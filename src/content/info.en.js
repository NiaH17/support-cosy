// English version of info.fr.js. Same structure: keep the two files in step.
// Translated from the French content (Cosy R290, installation manual FRV1). This includes safety text:
// have someone who knows the manual check it before relying on it on site.

// ── Unit specs (source: installation manual FRV1, section 7) ──────────────────

const UNIT_SPECS = {
  headers: ['', 'Cosy 6', 'Cosy 9', 'Cosy 12'],
  rows: [
    ['Nominal heating capacity (A7/W35)', '6 kW', '10.0 kW', '12.0 kW'],
    ['Turbo design capacity (A-5/W65)', '5.1 kW', '8.2 kW', '9.98 kW'],
    ['EcoMax design capacity (A-5/W50)', '5.6 kW', '8.7 kW', '11.25 kW'],
    ['Minimum capacity (A7/W35)', '1.9 kW', '2.7 kW', '2.7 kW'],
    ['Minimum capacity (A7/W55)', '1.6 kW', '2.4 kW', '2.5 kW'],
    ['Minimum capacity (A-7/W35)', '1.3 kW', '2.1 kW', '2.1 kW'],
    ['Minimum capacity (A-7/W55)', '1.2 kW', '1.7 kW', '1.8 kW'],
    ['COP (A7/W35) — EN 14511', '4.2 (at 5.63 kW)', '4.65 (at 8.1 kW)', '4.89 (at 9.1 kW)'],
    ['COP (A7/W55) — EN 14511', '—', '2.96 (at 8.0 kW)', '3.27 (at 9.1 kW)'],
    ['COP (A7/W65) — EN 14511', '2.3 (at 5.23 kW)', '2.42 (at 7.9 kW)', '2.71 (at 9.1 kW)'],
    ['Length', '855 mm', '855 mm', '855 mm'],
    ['Height', '1125 mm', '1375 mm', '1375 mm'],
    ['Depth', '595 mm', '595 mm', '595 mm'],
    ['Weight', '100 kg', '125 kg', '125 kg'],
    ['Volume', '0.44 m³', '0.56 m³', '0.56 m³'],
    ['Sound power (heating, A7/W55)', '58 dB(A)', '56 dB(A)', '61 dB(A)'],
    ['Sound power (heating, A7/W65)', '59 dB(A)', '57 dB(A)', '61 dB(A)'],
    ['Maximum flow temperature', '70 °C', '70 °C', '70 °C'],
    ['Maximum volumetric flow rate', '25 l/min', '28.9 l/min', '34.5 l/min'],
    ['Minimum volumetric flow rate', '7 l/min', '7 l/min', '7 l/min'],
    ['Minimum system volume', '90 L', '135 L', '135 L'],
    ['Maximum effective primary pipe length', '20 m', '25 m', '25 m'],
    ['Pipework connections', 'G1" flat-seal', 'G1" flat-seal', 'G1" flat-seal'],
    ['Refrigerant type', 'R290 (propane)', 'R290 (propane)', 'R290 (propane)'],
    ['Refrigerant charge', '0.65 kg', '0.88 kg', '1.30 kg'],
    ['Electrical supply', '230 V single phase 50 Hz', '230 V single phase 50 Hz', '230 V single phase 50 Hz'],
    ['Maximum rated current', '16 A', '20 A', '32 A'],
    ['Circuit breaker', 'Curve B', 'Curve B', 'Curve B'],
    ['Residual current device (RCD)', 'Type B', 'Type B', 'Type B'],
    ['Maximum Modbus cable length', '50 m', '50 m', '50 m'],
    ['Ingress protection rating', 'IPX5', 'IPX5', 'IPX5'],
    ['Start-up technology', 'Inverter', 'Inverter', 'Inverter'],
    ['Compressor type', 'Scroll', 'Scroll', 'Scroll'],
    ['Compressor oil', 'HATCOL 4467', 'HATCOL 4467', 'PAG-68 (Zerol RFL 68-EP)'],
    ['Maximum fan power', '140 W', '170 W', '275 W'],
    ['Maximum fan speed', '940 min⁻¹', '940 min⁻¹', '1400 min⁻¹'],
  ]
}

// ── Clearances (source: installation manual FRV1, section 6) ──────────────────

const CLEARANCES_NOTES = [
  'Dense shrubs and hedges that restrict airflow count as walls. Wire mesh, trellis and open-slatted fences can be ignored.',
  'Only one side wall is allowed in addition to the rear wall. If one side has a wall/fence >300 mm within 1 m, the other side must have none within 1 m.',
  'Wind-exposed sites: place the back of the unit facing a solid block (wall or fence) more than 250 mm away, at least as tall as the evaporator coil and more than 1200 mm wide.',
  'Gas meters and gas pipes are allowed in all zones. Underfloor void air bricks and drainage vents are allowed anywhere, even directly behind the unit.',
  'A unit placed at a distance other than the minimum safety distance increases the risk of accidental knocks over time.',
]

const CLEARANCES = {
  'Cosy 6': {
    operational: [
      { label: 'Front (from the ground to the bottom of the fan opening)', value: '500 mm' },
      { label: 'Sides — no wall/fence >300 mm within', value: '500 mm' },
      { label: 'Rear — mandatory minimum distance', value: '250 mm' },
      { label: 'Overhang (from the base)', value: '1500 mm (2000 mm if one side is restricted by a wall within 1 m)' },
    ],
    safety: [
      { label: 'Zone free of ignition sources (switches, connections, any ignition source)', value: '300 mm lateral / 950 mm vertical' },
      { label: 'Doors and opening windows (none allowed in the zone)', value: '300 mm lateral / 950 mm vertical' },
      { label: 'Permanently sealed windows, or entirely above the zone', value: 'Allowed' },
    ],
  },
  'Cosy 9 & 12': {
    operational: [
      { label: 'Front — door removal (from the ground to the bottom of the fan opening)', value: '500 mm' },
      { label: 'Front — above the bottom of the fan opening (avoids air recirculation)', value: '750 mm' },
      { label: 'Sides — no wall/fence >300 mm within', value: '500 mm' },
      { label: 'Rear — mandatory minimum distance', value: '250 to 500 mm' },
      { label: 'Overhang (from the base)', value: '1500 mm (2000 mm if one side is restricted by a wall within 1 m)' },
    ],
    safety: [
      { label: 'Zone free of ignition sources (switches, connections, any ignition source)', value: '300 mm lateral / 1200 mm vertical' },
      { label: 'Doors and opening windows (none allowed in the zone)', value: '300 mm lateral / 1200 mm vertical' },
      { label: 'Permanently sealed windows, or entirely above the zone', value: 'Allowed' },
    ],
  },
}

// ── R290 safety (source: installation manual FRV1, sections 1.3 to 1.7 and 14.5) ──

const R290_SAFETY = [
  {
    title: 'About R290',
    tone: 'red',
    items: [
      'R290 (propane) is a flammable refrigerant, safety class A3.',
      'Colourless and odourless: no odorant is added to help detect a leak.',
      'Heavier than air: it collects in low points (pipes, drains).',
      'A leak in the presence of an ignition source creates a risk of fire or explosion.',
    ],
  },
  {
    title: 'Before any work',
    tone: 'red',
    items: [
      'Do not pierce or burn any part of the unit.',
      'Do not smoke around the unit, whether while working or during transport. No naked flames nearby.',
      'Check that there is no ignition source near the product.',
      'Never store the unit in a confined space with continuously operating ignition sources (naked flames, gas appliances in operation, electric heaters).',
      'Store the unit where it is protected from mechanical damage that could cause a leak. If stored indoors, it must be in a room with enough floor area for its total refrigerant charge.',
      'Use a gas detector calibrated for R290, set to a maximum of 25% of the lower flammability limit (LFL).',
    ],
  },
  {
    title: 'Required qualifications',
    tone: 'amber',
    items: [
      'Only personnel who know the properties and hazards of R290 should open the unit.',
      'Working on the refrigerant circuit requires specific training in addition to standard repair procedures, because the refrigerant is flammable.',
      'Anyone working on or accessing the refrigerant circuit must hold a valid certificate from an accredited assessment body, confirming their competence to handle refrigerants safely.',
      'Work that needs the help of other competent people is carried out under the supervision of the person competent in class A3 refrigerants.',
      'Servicing follows only the recommendations of Octopus Heating, the original manufacturer.',
      'Follow the regulations of your jurisdiction relating to R290, in addition to this manual.',
    ],
  },
  {
    title: 'Positioning the unit',
    tone: 'amber',
    items: [
      'Install the unit away from any source of flammable gas.',
      'Secure the unit during all phases of installation to prevent it tipping over.',
      'Observe the operational and safety clearances (see "Clearances"), ideally from the site layout stage.',
      'The unit produces water (ice forming and melting): provide suitable drainage.',
    ],
  },
  {
    title: 'Suspected leak',
    tone: 'red',
    items: [
      'Contact Octopus Energy technical support immediately and keep all electronics and ignition sources away from the unit.',
      'A hissing sound from the unit may indicate a leak. The unit may also work harder, then stop.',
      'Never use an ignition source to detect a leak: no halide torch, no naked flame.',
      'Use an electronic detector suitable for R290, calibrated in an area free of refrigerant and set to a maximum of 25% of the LFL. Check that it is not itself an ignition source.',
      'Avoid detergents containing chlorine: they can corrode copper pipes.',
      'Extinguish or remove any naked flame.',
      'Never attempt to repair a suspected leak, a refrigerant pipe or a component.',
    ],
  },
  {
    title: 'General safety',
    tone: 'amber',
    items: [
      'Wear protective gloves to unpack and move the unit: the evaporator fins can cause injury.',
      'Do not touch the pipework when running: pipes and internal surfaces can exceed 100 °C.',
      'Components inside the closed casing can cause severe burns even after the unit has stopped.',
    ],
  },
  {
    title: 'First aid',
    tone: 'info',
    items: [
      'Asphyxiation (high concentrations): the casualty may not realise it. Move them to a well-ventilated area, lay them down and call a doctor immediately.',
      'Inhalation: go into fresh air. If breathing is difficult, give oxygen. Call a doctor if irritation persists.',
      'Skin: allow to evaporate, rinse thoroughly with soap and water, remove contaminated clothing. See a doctor if symptoms persist.',
      'Eyes: remove contact lenses, hold the eyelids open and rinse with water for 15 minutes. See a doctor if irritation persists.',
      'Ingestion: rinse the mouth with water. Do not induce vomiting. Never give anything by mouth to an unconscious person.',
    ],
  },
  {
    title: 'Fire and accidental release',
    tone: 'info',
    items: [
      'Suitable extinguishing media: powder, water spray or mist, AFFF foam. Cool containers exposed to fire with water spray.',
      'Unsuitable media: high-pressure water jet, carbon dioxide.',
      'Heating produces hazardous fumes. Wear self-contained breathing apparatus and protective clothing.',
      'Accidental release: ensure sufficient ventilation, evacuate to a safe area, keep the public away and remove all ignition sources.',
      'Do not release into the environment. Knock down gases and vapours with a water spray.',
    ],
  },
]

// ── Cosy Hub LEDs ─────────────────────────────────────────────────────────────

const LED_STATES = [
  { color: 'violet', blink: true, state: 'Flashing purple', meaning: 'Starting up' },
  { color: 'blue', blink: true, state: 'Flashing blue', meaning: 'Bluetooth on (ready to pair with the Octopus Energy app)' },
  { color: 'blue', blink: false, state: 'Solid blue', meaning: 'Wi-Fi on (ready to connect to the installer site)' },
  { color: 'yellow', blink: true, state: 'Flashing yellow', meaning: 'Zigbee on (ready to connect to the Cosy pods)' },
  { color: 'white', blink: false, state: 'Solid white', meaning: 'Connected / online' },
  { color: 'yellow', blink: false, state: 'Solid yellow', meaning: 'Wi-Fi connection lost' },
  { color: 'red', blink: false, state: 'Solid red', meaning: 'No primary pod' },
  { color: 'red', blink: true, state: 'Flashing red', meaning: 'The Cosy heat pump has a fault' },
]

// ── Commissioning ─────────────────────────────────────────────────────────────

const COMMISSIONING_SECTIONS = [
  {
    id: 'zones',
    title: 'Zone configuration',
    steps: [
      { step: 1, title: 'Open the Octopus app', detail: 'Go to the Octopus app and select your Cosy system.' },
      { step: 2, title: 'Go to the system settings', detail: 'Go to Settings → System settings → Zones.' },
      { step: 3, title: 'Configure the zones you want', detail: 'Turn zones on/off and give them room names if you wish.' },
      { step: 4, title: 'Assign pods to zones', detail: 'For each active zone, assign the matching thermostat pod(s).' },
    ],
  },
  {
    id: 'flow-temps',
    title: 'Flow temperatures',
    steps: [
      { step: 1, title: 'Open the setpoints page', detail: 'Press the menu button at the top left, then go to the "Setpoints" page.' },
      { step: 2, title: 'Turn on weather compensation', detail: 'Turn on weather compensation.' },
      { step: 3, title: 'Set the maximum flow temperatures', detail: 'Set the target flow temperature and the maximum weather compensation flow temperature to the design flow temperature.' },
      { step: 4, title: 'Set the minimum flow temperature', detail: 'Set the minimum weather compensation flow temperature to 36 °C.' },
      { step: 5, title: 'Leave the high outdoor temperature', detail: 'Leave the weather compensation high outdoor temperature at 12 °C.' },
      { step: 6, title: 'Set the low outdoor temperature', detail: 'Set the weather compensation low outdoor temperature to the outdoor temperature used in the design calculation.' },
    ],
    note: 'The domestic hot water temperature is not set during commissioning. The hot water temperature and schedule are set through the Octopus app controls for the Cosy system.',
  },
  {
    id: 'pods',
    title: 'Pairing pods',
    steps: [
      { step: 1, title: 'Check the hub AP mode', detail: 'Make sure the Cosy Hub Wi-Fi AP mode is on (the status LED is solid blue).' },
      { step: 2, title: 'Remove the battery tab', detail: 'Remove the battery tab from the Cosy pod and wait for the pod status LED to flash purple.' },
      { step: 3, title: 'Scan the QR code', detail: 'Scan the QR code on the back of the Cosy pod with the tablet or phone. The first Cosy pod scanned becomes the primary pod for the zone.' },
      { step: 4, title: '"Link room sensor" page', detail: 'Scanning automatically opens the "Link room sensor" page on the installer site.' },
      { step: 5, title: 'Assign the pod to a zone', detail: 'If there is more than one heating zone, the pod must be assigned to a zone.' },
      { step: 6, title: 'Name the pod', detail: 'Name the Cosy pod after the room where it will be installed (for example "Living room").' },
      { step: 7, title: 'Fix the pod', detail: 'Fix the pod onto the mounted wall plate.' },
      { step: 8, title: 'Repeat for the other pods', detail: 'Repeat the steps above to set up the other Cosy pods.' },
      { step: 9, title: 'Check the pod list', detail: 'Use the menu to go to the "Pods" page and check that all the Cosy pods are listed correctly.' },
      { step: 10, title: 'Change the primary pod if needed', detail: 'If the primary pod needs to be changed, go to the "System configuration" page and select the sensor from the "Primary Sensor" drop-down list.' },
    ],
    note: 'NOTE: each zone must have at least one pod. CAUTION: Zigbee devices that use open-access networks (e.g. Philips Hue bulbs) can prevent pairing. Switch off all wireless / connected devices in the property and try pairing again if interference is suspected.',
    link: { label: 'Go to troubleshooting', path: '/depannage' },
  },
]

// ── Procedures ────────────────────────────────────────────────────────────────

const PROCEDURES = [
  {
    id: 'purge-air',
    title: 'Air purge',
    category: 'Maintenance',
    description: 'Air purge from AP installer mode.',
    steps: [
      { step: 1, title: 'Enter AP installer mode', detail: 'Open the System configuration tab.' },
      { step: 2, title: 'Check that all emitters are open', detail: 'Make sure all emitters are fully open, including underfloor heating zones.' },
      { step: 3, title: 'Set the primary pump to 100%', detail: 'Set the primary pump to "on".' },
      { step: 4, title: 'Turn on the DHW pump', detail: 'Turn on the DHW pump switch to purge air from the domestic hot water circuit.' },
      { step: 5, title: 'Repeat for each zone', detail: 'Once the DHW circuit is done, repeat for zone 1 (then zone 2 / Aux if needed) until the excess air has been removed. Set the DHW pump to "off" before moving to zone 1, and zone 1 to "off" before moving to zone 2.' },
    ],
    note: 'If an active flow fault prevents the purge, power cycle the heat pump from the isolator. Wait a few minutes, switch it back on, then immediately carry out a purge via AP mode.',
  },
  {
    id: 'reset-pods',
    title: 'Resetting pods',
    category: 'Configuration',
    description: 'To be done if pods are not responding or need to be paired again.',
    steps: [
      { step: 1, title: 'Remove all pods', detail: 'Go to the "Pods" page in AP installer mode and remove all pods (the remove buttons are on the far right; you may need to scroll the page sideways to see them).' },
      { step: 2, title: 'Identify the pods to reset', detail: 'Reset any pod that is not flashing purple, as described in the following steps.' },
      { step: 3, title: 'Remove the batteries', detail: 'Remove the batteries from the pod.' },
      { step: 4, title: 'Hold the boost button and re-insert the batteries', detail: 'Hold down the boost button and re-insert the batteries (while still holding the boost button).' },
      { step: 5, title: 'Wait for the red flashing to stop', detail: 'Wait for the pod\'s red LED to stop flashing (this can take around 15 seconds). The LED then turns purple and flashes.' },
      { step: 6, title: 'Re-pair the pod', detail: 'Re-pair the pod following the procedure described in "Pairing pods".' },
    ],
  },
  {
    id: 'zigbee-reset',
    title: 'Zigbee reset',
    category: 'Configuration',
    description: 'Zigbee is the connection type that Cosy pods use to send data to the Cosy Hub. If several attempts to pair Cosy pods fail, a Zigbee reset may be needed to clear the history. The manufacturing code is needed for this procedure. To get it, submit a technical support request. This code is different for each unit.',
    steps: [
      { step: 1, title: 'Enter AP installer mode', detail: 'Switch to AP (access point) mode, i.e. installer mode.' },
      { step: 2, title: 'Connect to the AP site', detail: 'Connect to the access point (AP) website.' },
      { step: 3, title: 'Go to the pods page', detail: 'Go to the Cosy pods page.' },
      { step: 4, title: 'Remove all pods', detail: 'Remove all Cosy pods from the system.' },
      { step: 5, title: 'Enter the manufacturing code', detail: 'Go to the manufacturing setting and enter the manufacturing code.' },
      { step: 6, title: 'Select "Factory Reset Zigbee"', detail: 'Select "Factory Reset Zigbee". Note: do not select "Factory Restore" or any other option on this page.' },
      { step: 7, title: 'Check for purple flashing', detail: 'Check that all Cosy pods are flashing purple. If not, reset the pod (see the "Resetting pods" section).' },
      { step: 8, title: 'Re-pair the pods', detail: 'Re-pair the pods as normal.' },
    ],
    warning: '⚠️ This action removes all paired pods. You will need to pair each device again.',
  },
  {
    id: 'strainer',
    title: 'Cleaning the internal strainer',
    category: 'Maintenance',
    description: 'Carry out once a year or if a flow error is displayed.',
    steps: [
      { step: 1, title: 'Isolate the unit', detail: 'Switch off the rotary isolator.' },
      { step: 2, title: 'Lock out and isolate', detail: 'Lock the rotary isolator and follow the safe isolation procedure.' },
      { step: 3, title: 'Isolate the primary flow and return', detail: 'Close the primary flow and return valves at the back of the unit.' },
      { step: 4, title: 'Remove the front cover', detail: 'Remove the front cover of the heat pump.' },
      { step: 5, title: 'Release the water pressure safely', detail: 'Gradually loosen the strainer until water starts to flow out of the unit.' },
      { step: 6, title: 'Remove the strainer', detail: 'Fully unscrew the strainer from the filter body.' },
      { step: 7, title: 'Remove the filter mesh', detail: 'Remove the filter and clean the mesh thoroughly.' },
      { step: 8, title: 'Refit', detail: 'Refit the strainer, checking that the seal is still in good condition.' },
      { step: 9, title: 'Reopen the isolators and bleed', detail: 'Reopen the flow and return valves, then bleed the air at the unit\'s air vent.' },
      { step: 10, title: 'Refit the cover', detail: 'Put the front cover back in place.' },
      { step: 11, title: 'Switch the rotary isolator back on', detail: 'Switch the rotary isolator back on.' },
      { step: 12, title: 'Purge the air from the system', detail: 'Purge the system following the air purge procedure.', link: { label: 'Open the air purge procedure', procedure: 'purge-air' } },
    ],
  },
  {
    id: 'secondary-pump',
    title: 'Setting the secondary pump',
    category: 'Configuration',
    description: 'To achieve a ΔT of 5 on a 4-pipe buffer vessel system: let the flow temperature reach its setpoint before adjusting the secondary pump. Use the fixed flow temperature the system was designed for to speed up the process.',
    steps: [
      { step: 1, title: 'Open all emitters', detail: 'Make sure all emitters are fully open, including underfloor heating zones.' },
      { step: 2, title: 'Fit clamp-on thermometers', detail: 'Fit clamp-on thermometers to the flow and return on the emitter side of the buffer vessel.' },
      { step: 3, title: 'Monitor and adjust', detail: 'Monitor the temperature at both clamps. When the unit is producing the desired flow temperature setpoint and modulating, adjust the secondary pump speed to achieve a ΔT of 5 between the emitter flow and return.' },
    ],
    note: 'With underfloor heating, a higher flow temperature triggers the thermostat, which closes the 2-port valve.',
  },
]

// ── Shared ────────────────────────────────────────────────────────────────────
// The "engineer-mode" section is left out in English: it translates the (English) controller screens into French.

const SECTIONS = [
  { id: 'r290', label: 'R290 safety', subtitle: 'Flammable refrigerant, qualifications, emergencies', icon: '⚠️' },
  { id: 'specs', label: 'Technical specifications', subtitle: 'Dimensions, weight, electrical, refrigerant', icon: '📐' },
  { id: 'clearances', label: 'Clearances', subtitle: 'Spacing and safety zones around the unit', icon: '📏' },
  { id: 'hub', label: 'Cosy Hub', subtitle: 'LEDs & operation', icon: '💡' },
  { id: 'commissioning', label: 'Commissioning', subtitle: 'Zones, temperatures, pods', icon: '⚙️' },
  { id: 'procedures', label: 'Procedures', subtitle: 'Purge, reset, maintenance', icon: '🛠️' },
  { id: 'manual', label: 'Installation manual', subtitle: 'Download the full manual (PDF, French)', icon: '📘' },
]

export default { UNIT_SPECS, CLEARANCES_NOTES, CLEARANCES, R290_SAFETY, LED_STATES, COMMISSIONING_SECTIONS, PROCEDURES, SECTIONS }
