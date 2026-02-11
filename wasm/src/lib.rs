use serde::{Deserialize, Serialize};
use strsim::jaro_winkler;
use wasm_bindgen::prelude::*;

#[derive(Debug, Deserialize, Serialize, Clone)]
pub struct Location {
    pub name: String,
    pub modern_name: String,
    pub lat: f64,
    pub lon: f64,
}

#[derive(Debug, Serialize)]
struct ScoredLocation {
    name: String,
    modern_name: String,
    lat: f64,
    lon: f64,
    score: f64,
}

#[wasm_bindgen]
pub fn search(query: &str, data: &str) -> JsValue {
    let locations: Vec<Location> = match serde_json::from_str(data) {
        Ok(l) => l,
        Err(_) => return JsValue::from_str("[]"),
    };

    let query_lower = query.to_lowercase();

    let mut scored: Vec<ScoredLocation> = locations
        .into_iter()
        .map(|loc| {
            let name_lower = loc.name.to_lowercase();
            let modern_lower = loc.modern_name.to_lowercase();

            // Score against both historical and modern name, take the best
            let name_score = jaro_winkler(&query_lower, &name_lower);
            let modern_score = jaro_winkler(&query_lower, &modern_lower);

            // Bonus for prefix match
            let prefix_bonus = if name_lower.starts_with(&query_lower)
                || modern_lower.starts_with(&query_lower)
            {
                0.15
            } else {
                0.0
            };

            let best_score = name_score.max(modern_score) + prefix_bonus;

            ScoredLocation {
                name: loc.name,
                modern_name: loc.modern_name,
                lat: loc.lat,
                lon: loc.lon,
                score: best_score,
            }
        })
        .filter(|s| s.score > 0.6)
        .collect();

    scored.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap());
    scored.truncate(5);

    serde_json::to_string(&scored)
        .map(|s| JsValue::from_str(&s))
        .unwrap_or_else(|_| JsValue::from_str("[]"))
}
