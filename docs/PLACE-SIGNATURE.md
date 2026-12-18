# Place Signature — TTG-I / Naviverse

**Specification:** Place Signature v0.1  
**Status:** Proposed data model; not yet integrated into Navid.win or a live field-planning application.

## Purpose

Create a reusable, multi-purpose profile for a place before visiting it. A signature should help compare destinations, choose a suitable time window, prepare for environmental conditions, and understand what can be observed or responsibly documented there.

The signature is a planning aid, not a medical assessment, ecological permit, or safety guarantee.

## Design principles

1. **Decision-useful first:** UV, air quality, weather, crowding, shade, terrain, access and site rules influence whether and when to visit.
2. **Evidence and freshness:** every dynamic value needs a source, timestamp, location resolution and confidence/freshness label.
3. **Separate unlike measurements:** do not blend personal exposure conditions, ecology, astronomy and particle physics into one opaque score.
4. **No invented precision:** missing data is unknown, not zero. Do not estimate crowd density or ecological quality without a defensible source or a clearly labelled observation.
5. **Respect the site:** permissions and collection restrictions override curiosity.
6. **Privacy by default:** exact personal routes, home location, live position, private access notes and device/network details must not enter the public place record.
7. **Human adjustment:** allow a person to choose priorities (shade, low crowding, easy terrain, botanical richness, accessibility) and explain why a time/place was recommended.

## Signature layers

### A. Visit conditions — operational

| Field | Meaning | Typical sources |
|---|---|---|
| uvlevel | Solar UV Index by forecast hour | Met Office world forecast; other attributable weather services |
| airquality | AQI and particulate concentrations, with scale specified | Official monitoring stations / named air-quality provider |
| temperature | Air temperature by hour | Weather provider |
| feels_like | Provider's apparent-temperature value | Weather provider |
| wind | Speed, direction and gusts where available | Weather provider |
| precipitation | Probability and expected amount | Weather provider |
| humidity | Relative humidity | Weather provider |
| shadelevel | Estimated or observed shade availability along intended route | Site map, imagery, field observation |
| crowdlevel | Expected or observed visitor density | Published visitor estimates or explicitly timestamped observation |
| noiselevel | Expected or observed sound environment | Timestamped field observation; avoid unsupported claims |
| accessibility | Path surface, slope, stairs, toilets, parking, transit and seasonal restrictions | Site operator / map / field verification |
| opening_status | Opening hours, closures, entry requirements and booking | Site operator |
| site_rules | Collection, photography, drone, animal and restricted-area rules | Site operator / land manager |

Use the provider's original UV scale and AQI system. Never silently convert or compare different AQI scales. For UV, retain the hourly/three-hour forecast timestamp, not only a daily maximum.

### B. Habitat and discovery — observational

- habitat_types: woodland, riparian, garden, semi-arid slope, orchard, grassland, wetland, urban green space, etc.
- vegetation_structure: canopy, shrub layer, ground cover, bare soil and seasonal condition.
- water_features: stream, pond, lake, spring, irrigation and observed status.
- biodiversity_observations: dated, identified observations with confidence and evidence links.
- seasonal_notes: phenology, flowering/fruiting, dormancy, migration or other seasonal observations.
- geology_notes: visible substrate, erosion, rock formations and trail conditions.

An observation is not a verified species record until identification confidence and evidence are recorded.

### C. Collection and handling permissions

Use explicit values:
- observation_only
- fallen_material_only_if_permitted
- collection_by_permission
- collection_prohibited
- unknown_check_with_manager

A botanical garden, curated collection, protected habitat or managed research site must default to observation_only unless its own current rules explicitly authorize something else. Do not remove living plants, seeds, roots, flowers, fungi, soil, rocks or other material without permission. Do not taste or make tea from unidentified field plants.

### D. Scientific context — non-actionable for personal exposure

#### neutrinoactivitylevel (legacy alias: nutrinoactivitylevel)

This is a research-context label, **not** a health, radiation, danger, shielding or destination-avoidance score.

Neutrinos are ubiquitous, electrically neutral particles that interact extremely weakly with matter. Ordinary buildings, mountains, rocks and urban mass do not provide a practical personal neutrino shield. A map of terrain or building mass must not be interpreted as a map of neutrino exposure.

Possible research metadata:
- particle_context.status: general_background, event_alert_available, specialized_measurement, or unknown.
- particle_context.source: named observatory or scientific publication.
- particle_context.event_time: source event timestamp, if relevant.
- particle_context.sky_direction: reported celestial direction/uncertainty, if available.
- particle_context.energy_class: only when reported by the scientific source.
- particle_context.interpretation: a short plain-language summary and limitation.

High-energy neutrino alerts (for example, from IceCube) identify candidate astronomical events and sky regions for scientific follow-up. They do not provide a local neutrino activity reading for an individual park, and should not affect a visitor's safety recommendation.

## Recommendation logic

Do not produce one blended safety score. Generate separate transparent outputs:

1. **Visit window:** compare UV, AQI, temperature, wind, precipitation, opening hours and daylight.
2. **Comfort fit:** shade, crowding, slope, path condition and the user's stated activity intensity.
3. **Discovery fit:** habitat diversity, seasonal interest, water features and available observation opportunities.
4. **Permission fit:** whether the intended activity is allowed; prohibitions override any discovery score.
5. **Scientific context:** show neutrino/particle research notes separately, without treating them as a visit hazard.

Each recommendation should state the main reasons, data source, update time, unknowns and any caveats.

## Example signature (illustrative, not live data)

```json
{
  "schema_version": "0.1",
  "place_id": "example-woodland-001",
  "display_name": "Example Woodland",
  "location_precision": "park-level",
  "visit_conditions": {
    "uvlevel": {"value": null, "unit": "UVI", "status": "unknown"},
    "airquality": {"value": null, "scale": "provider-defined", "status": "unknown"},
    "temperature": {"value": null, "unit": "C", "status": "unknown"},
    "shadelevel": {"value": null, "status": "unknown"},
    "crowdlevel": {"value": null, "status": "unknown"}
  },
  "habitat": {"habitat_types": ["woodland"], "observations": []},
  "permissions": {"collection": "unknown_check_with_manager"},
  "particle_context": {
    "status": "general_background",
    "is_personal_exposure_metric": false,
    "is_visit_safety_input": false
  },
  "provenance": [],
  "last_reviewed": null
}
```

## Source policy and initial references

- Met Office world forecasts: https://weather.metoffice.gov.uk/guides/world-forecast — its published guide describes three-hourly worldwide forecasts including weather, temperature, wind, UV and feels-like temperature.
- Met Office UV and sun health: https://weather.metoffice.gov.uk/warnings-and-advice/seasonal-advice/health-wellbeing/uv/uv-and-sun-health
- Met Office DataHub UV definitions: https://datahub.metoffice.gov.uk/definition-of-codes
- IceCube neutrinos: https://icecube.wisc.edu/outreach/neutrinos/
- IceCube detector overview: https://icecube.wisc.edu/science/icecube/
- IceCube real-time alerts: https://icecube.wisc.edu/science/real-time-alerts/
- NASA GCN IceCube mission page: https://gcn.nasa.gov/missions/icecube

## Next steps

- Create a JSON Schema Draft 2020-12 for Place Signature v0.1.
- Add source adapters only after their availability, resolution, terms and update frequency are verified.
- Keep the private trip planner separate from public place records.
- Build a map visualization that distinguishes visit-condition layers from habitat observations and scientific context.
- Connect the schema to a future Navid.win TTG submenu only after a reviewed prototype.
