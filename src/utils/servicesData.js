export const servicesData = {
  ac: [
    {
      id: 1,
      name: "Split AC Service",
      image: require("../assets/images/ac.jpg"),
      subServices: [
        { id: 101, name: "Jet Service", price: 549, desc: "Complete AC cleaning", image: require("../assets/serviceImages/ac_jet.jpg") },
        { id: 102, name: "Foam Service", price: 649, desc: "Foam deep clean", image: require("../assets/serviceImages/ac_foam.jpg") },
        { id: 103, name: "Gas Refill", price: 899, desc: "Gas top-up", image: require("../assets/serviceImages/ac_gas.jpg") },
        { id: 104, name: "General Service", price: 399, desc: "Basic checkup", image: require("../assets/serviceImages/ac_general.jpg") },
      ],
    },
    {
      id: 2,
      name: "Window AC Service",
      image: require("../assets/images/window.jpg"),
      subServices: [
        { id: 201, name: "Jet Service", price: 499, desc: "Jet cleaning", image: require("../assets/serviceImages/window_jet.jpg") },
        { id: 202, name: "Foam Wash", price: 599, desc: "Foam wash", image: require("../assets/serviceImages/window_foam.jpg") },
        { id: 203, name: "Gas Refill", price: 799, desc: "Gas top-up", image: require("../assets/serviceImages/window_gas.jpg") },
        { id: 204, name: "Checkup", price: 299, desc: "Basic check", image: require("../assets/serviceImages/window_check.jpg") },
      ],
    },
  ],

  cleaning: [
    {
      id: 3,
      name: "Bathroom Cleaning",
      image: require("../assets/images/cleaning.jpg"),
      subServices: [
        { id: 301, name: "Classic Clean", price: 399, desc: "Basic cleaning", image: require("../assets/serviceImages/bath_classic.jpg") },
        { id: 302, name: "Deep Clean", price: 499, desc: "Deep scrub", image: require("../assets/serviceImages/bath_deep.jpg") },
        { id: 303, name: "Tile Polish", price: 299, desc: "Tile polish", image: require("../assets/serviceImages/bath_tile.jpg") },
        { id: 304, name: "Odour Removal", price: 199, desc: "Smell removal", image: require("../assets/serviceImages/bath_odour.jpg") },
      ],
    },
  ],

  plumber: [
    {
      id: 4,
      name: "Tap Repair",
      image: require("../assets/images/plumber.jpg"),
      subServices: [
        { id: 401, name: "Leak Fix", price: 99, desc: "Leak fix", image: require("../assets/serviceImages/tap_leak.jpg") },
        { id: 402, name: "Handle Fix", price: 79, desc: "Handle repair", image: require("../assets/serviceImages/tap_handle.jpg") },
        { id: 403, name: "Valve Change", price: 149, desc: "Valve replace", image: require("../assets/serviceImages/tap_valve.jpg") },
        { id: 404, name: "Inspection", price: 49, desc: "Inspection", image: require("../assets/serviceImages/tap_check.jpg") },
      ],
    },
  ],

  electrician: [
    {
      id: 5,
      name: "Electrical Repair",
      image: require("../assets/images/electrician.jpg"),
      subServices: [
        { id: 501, name: "Switch Fix", price: 79, desc: "Switch repair", image: require("../assets/serviceImages/elec_switch.jpg") },
        { id: 502, name: "Fan Install", price: 199, desc: "Fan fitting", image: require("../assets/serviceImages/elec_fan.jpg") },
        { id: 503, name: "Light Repair", price: 99, desc: "Light fixing", image: require("../assets/serviceImages/elec_light.jpg") },
        { id: 504, name: "Wiring Check", price: 149, desc: "Wiring test", image: require("../assets/serviceImages/elec_wiring.jpg") },
      ],
    },
  ],

  carpenter: [
    {
      id: 6,
      name: "Carpenter Work",
      image: require("../assets/images/carpenter.jpg"),
      subServices: [
        { id: 601, name: "Wood Cutting", price: 879, desc: "Wood cutting", image: require("../assets/serviceImages/wood_cut.jpg") },
        { id: 602, name: "Dining Table Install", price: 1299, desc: "Dining table installation", image: require("../assets/serviceImages/table_install.jpg") },
        { id: 603, name: "Bed Repair", price: 799, desc: "Bed repair", image: require("../assets/serviceImages/bed_repair.jpg") },
        { id: 604, name: "Doors Check", price: 1149, desc: "Doors inspection", image: require("../assets/serviceImages/door_check.jpg") },
      ],
    },
  ],
};
