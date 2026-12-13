export type Helpline = {
  code: string;
  country: string;
  service: string;
  display: string;
  tel: string;
  note: string;
  timeZones: RegExp;
};

export const HELPLINES: Helpline[] = [
  {
    code: "IN",
    country: "India",
    service: "Tele-MANAS",
    display: "14416",
    tel: "14416",
    note: "Free, 24/7",
    timeZones: /^Asia\/(Kolkata|Calcutta)$/,
  },
  {
    code: "US",
    country: "USA",
    service: "988 Suicide & Crisis Lifeline",
    display: "988",
    tel: "988",
    note: "Free, 24/7",
    timeZones:
      /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana|Kentucky)|Pacific\/Honolulu)/,
  },
  {
    code: "UK",
    country: "UK",
    service: "Samaritans",
    display: "116 123",
    tel: "116123",
    note: "Free, 24/7",
    timeZones: /^Europe\/London$/,
  },
  {
    code: "CA",
    country: "Canada",
    service: "9-8-8 Suicide Crisis Helpline",
    display: "988",
    tel: "988",
    note: "Free, 24/7",
    timeZones:
      /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal)/,
  },
  {
    code: "AU",
    country: "Australia",
    service: "Lifeline",
    display: "13 11 14",
    tel: "131114",
    note: "Free, 24/7",
    timeZones: /^Australia\//,
  },
];
