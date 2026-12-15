export type Publication = {
  authors: string[];
  title: string;
  venue: string;
  year: number;
  type: "journal" | "conference";
  doi?: string; // 예: 10.1109/ACCESS.2024.xxxxxxx
  // 심사 중인 논문에만 적습니다. 게재가 확정되면 이 두 줄을 지우면 일반 목록으로 옮겨집니다.
  status?: "under review";
  submitted?: string; // 투고 시기. 예: "Aug 2026"
};

/**
 * 저자 이름 앞에 * 를 붙이면 굵게 표시됩니다 (연구실 소속 표시).
 * 예: "*J Lee" → J Lee (굵게). 같은 이니셜의 다른 저자는 * 없이 "J Lee" 로 둡니다.
 */
export const LAB_AUTHOR_MARK = "*";

export const publications: Publication[] = [
  {
    authors: ["*J Lee", "S Hwang"],
    title:
      "Ramp-Coordinated Emergency Frequency Support by VSC-HVDC and a Supercapacitor E-STATCOM in Low-Inertia AC/DC Hybrid Grids",
    venue: "Electronics (MDPI)",
    year: 2026,
    type: "journal",
    status: "under review",
    submitted: "Dec 2026",
  },
  {
    authors: ["*J Lee", "J Jang", "M Yoon"],
    title:
      "Energy-Efficient Triangular Frequency Support of Coordinated Wind Turbines and E-STATCOMs: A Closed-Form Approach",
    venue: "IEEE Transactions on Power Systems",
    year: 2026,
    type: "journal",
    status: "under review",
    submitted: "Aug 2026",
  },
  {
    authors: ["*J Lee", "M Yoon", "G Jang"],
    title: "Analytical Approach for Novel Temporary Frequency Support Control of VSC HVDC",
    venue: "IEEE Access",
    year: 2024,
    type: "journal",
  },
  {
    authors: ["*J Lee", "Y Jung", "J Lee", "J Shin", "S Cha", "S Song", "S Min", "J Moon", "K Hur", "J Choi", "G Jang"],
    title: "South Korean Power System Operation and Renewable Integration: Using Artificial Intelligence Applications",
    venue: "IEEE Power and Energy Magazine",
    year: 2024,
    type: "journal",
  },
  {
    authors: ["*J Lee", "D Lee", "M Yoon", "G Jang"],
    title: "Probabilistic Power Flow Based Renewable Energy Line Flow Sensitivity Analysis",
    venue: "Journal of Electrical Engineering & Technology",
    year: 2023,
    type: "journal",
  },
  {
    authors: ["*J Lee", "D Lee", "J Lee", "M Yoon", "G Jang"],
    title: "Offshore MTDC Transmission Expansion for Renewable Energy Scale-Up in Korean Power System: DC Highway",
    venue: "Journal of Electrical Engineering & Technology",
    year: 2023,
    type: "journal",
  },
  {
    authors: ["D Lee", "H Kim", "*J Lee", "C Han", "G Jang"],
    title: "Autonomous frequency smoothing control of offshore wind-linked HVDC for low-inertia system",
    venue: "Electric Power Systems Research",
    year: 2023,
    type: "journal",
  },
  {
    authors: ["D Lee", "S Kang", "*J Lee", "G Jang"],
    title: "Impact of frequency control from wind turbine generator linked to HVDC system on sub-synchronous oscillation",
    venue: "Energy Reports",
    year: 2023,
    type: "journal",
  },
  {
    authors: ["D Lee", "*J Lee", "G Jang"],
    title: "Stochastic Approach to Hosting Limit of Transmission System and Improving Method Utilizing HVDC",
    venue: "Applied Sciences",
    year: 2022,
    type: "journal",
  },
  {
    authors: ["*J Lee", "S Jeong", "H Kim", "Y Yoo", "S Jung", "M Yoon", "G Jang"],
    title: "Analytical Approach for Fast Frequency Response Control of VSC HVDC",
    venue: "IEEE Access",
    year: 2021,
    type: "journal",
  },
  {
    authors: ["H Kim", "*J Lee", "J Lee", "G Jang"],
    title: "Novel Coordinated Control Strategy of BESS and PMSG-WTG for Fast Frequency Response",
    venue: "Applied Sciences",
    year: 2021,
    type: "journal",
  },
  {
    authors: ["Z Zhang", "*J Lee", "G Jang"],
    title: "Improved Control Strategy of MMC-HVDC to Improve Frequency Support of AC System",
    venue: "Applied Sciences",
    year: 2020,
    type: "journal",
  },
  {
    authors: ["S Jeong", "*J Lee", "M Yoon", "G Jang"],
    title: "Energy Storage System Event-Driven Frequency Control Using Neural Networks to Comply with Frequency Grid Code",
    venue: "Energies",
    year: 2020,
    type: "journal",
  },
  {
    authors: ["*J Lee", "Y Yoo", "M Yoon", "G Jang"],
    title: "Advanced Fault Ride-Through Strategy by an MMC HVDC Transmission for Off-Shore Wind Farm Interconnection",
    venue: "Applied Sciences",
    year: 2019,
    type: "journal",
  },
  {
    authors: ["S Song", "J Kim", "*J Lee", "G Jang"],
    title: "AC Transmission Emulation Control Strategies for the BTB VSC HVDC System in the Metropolitan Area of Seoul",
    venue: "Energies",
    year: 2017,
    type: "journal",
  },

  // ---------- 학술대회 논문 (type: "conference") ----------
  // Publications 페이지의 Conference Papers 란에 따로 표시됩니다.
  {
    authors: ["*이정훈", "장정수", "윤민한"],
    title: "주파수 보조를 위한 풍력발전기와 E-STATCOM의 협조제어 기법에 관한 연구",
    venue: "대한전기학회 전력기술부문회 추계학술대회",
    year: 2026,
    type: "conference",
  },
  {
    authors: ["김수민", "강석준", "김민석", "이민지", "장길수", "*이정훈"],
    title: "드룹 계수 변화에 따른 MMC-MTDC 소신호 안정도 분석",
    venue: "대한전기학회 전력기술부문회 추계학술대회",
    year: 2026,
    type: "conference",
  },
  {
    authors: ["S Jeong", "*J Lee", "G Jang"],
    title: "A Novel VSC HVDC Frequency Control Strategy Based on Neural Network Power Estimation Using ROCOF",
    venue: "IFAC-PapersOnLine",
    year: 2019,
    type: "conference",
  },
  {
    authors: ["Z Zhang", "*J Lee", "C Han", "S Jeong", "G Jang"],
    title: "An Advance Index to Evaluate the Stability of MMC-HVDC and Offshore Wind Power Generation",
    venue: "IEEE International Conference on Advanced Power System Automation and Protection (APAP)",
    year: 2019,
    type: "conference",
  },
  {
    authors: ["Z Zhang", "*J Lee", "G Jang"],
    title: "A Study on the Impact of Capacitor Time Constant of MMC-HVDC for System Stability",
    venue: "대한전기학회 학술대회",
    year: 2019,
    type: "conference",
  },
  {
    authors: ["*J Lee", "S Jung", "G Jang"],
    title: "HVDC Grid Support Capability in Jeju Grid",
    venue: "AFORE",
    year: 2018,
    type: "conference",
  },
];
