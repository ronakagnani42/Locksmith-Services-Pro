// London areas we cover. Each gets its own page at /areas/<slug>.
// `intro` is unique per area so the pages aren't duplicates of each other.
export type Area = { slug: string; name: string; intro: string; postcodes: string };

export const areas: Area[] = [
  { slug: "camden", name: "Camden", postcodes: "NW1, NW3, NW5, WC1", intro: "From Victorian terraces in Kentish Town to mansion blocks in Hampstead, Camden doors range from period timber to modern composite. Our Camden locksmiths carry parts for both, so most jobs are finished on the first visit." },
  { slug: "islington", name: "Islington", postcodes: "N1, N5, N7, N19", intro: "Islington has a lot of converted flats with shared entrances, so we often work on communal doors, entry systems and individual flat locks in the same building. We cover Angel, Highbury, Holloway and Archway day and night." },
  { slug: "hackney", name: "Hackney", postcodes: "E2, E5, E8, E9, N16", intro: "Hackney's mix of new-build developments and older housing stock means everything from euro cylinders to sash-window locks. We help landlords and tenants in Dalston, Stoke Newington, Homerton and London Fields." },
  { slug: "tower-hamlets", name: "Tower Hamlets", postcodes: "E1, E3, E14", intro: "Canary Wharf offices, Bow conversions and Whitechapel shops all need different security. We fit commercial door closers, access control and anti-snap cylinders across Tower Hamlets." },
  { slug: "westminster", name: "Westminster", postcodes: "W1, SW1, W2, NW8", intro: "In Westminster we look after retail units in the West End, embassies' neighbours in Belgravia and residential blocks in Maida Vale. Discreet, uniformed engineers and British Standard locks as standard." },
  { slug: "kensington", name: "Kensington", postcodes: "W8, W11, W14, SW7", intro: "Kensington's period properties often have heavy front doors, ornate ironmongery and electric gates. We repair and upgrade them without spoiling original features." },
  { slug: "chelsea", name: "Chelsea", postcodes: "SW3, SW10", intro: "Chelsea homes frequently have mews gates, garage doors and high-value contents insurance requirements. We fit insurer-approved locks and maintain automated gates across SW3 and SW10." },
  { slug: "hammersmith", name: "Hammersmith & Fulham", postcodes: "W6, W12, SW6", intro: "Riverside flats, Fulham terraces and Shepherd's Bush shopfronts: our Hammersmith and Fulham team handles lockouts, uPVC door faults and shop security on the same day." },
  { slug: "wandsworth", name: "Wandsworth", postcodes: "SW11, SW12, SW15, SW17, SW18", intro: "Wandsworth families in Clapham, Balham, Putney and Tooting call us for lockouts, back-door upgrades and side-gate security. We reach most of the borough in around 30 minutes." },
  { slug: "lambeth", name: "Lambeth", postcodes: "SE11, SW2, SW4, SW8, SW9", intro: "From Brixton high-street shops to Vauxhall apartment blocks and Streatham houses, we cover all of Lambeth for emergency entry, lock changes and commercial automatic doors." },
  { slug: "southwark", name: "Southwark", postcodes: "SE1, SE5, SE15, SE16, SE22", intro: "Southwark covers London Bridge offices, Peckham shops and Dulwich homes. We fit automatic door operators for businesses and anti-snap locks for homes across the borough." },
  { slug: "greenwich", name: "Greenwich", postcodes: "SE3, SE7, SE9, SE10, SE18", intro: "Greenwich has a lot of driveways and larger plots, so as well as locks we install and repair electric gates in Blackheath, Eltham, Charlton and Woolwich." },
];
