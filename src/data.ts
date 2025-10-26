import { INewsItem, INotification, IOnlineUser, IUserData } from "./types";

export const userData: IUserData = {
  name: "Tabay",
  gender: "Male",
  position: "UI/UX Designer",
  office: "Kantor Sahid",
  member_since: "01 Juni 2021",
  today_activity: {
    check_in: "08:30",
    check_out: null,
  },
};
export const newsItems: INewsItem[] = [
  {
    id: 1,
    author: "Ana Riswati",
    date: "30 Mei 2022",
    day: "Senin",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
    avatar: "https://avatar.iran.liara.run/public/girl?username=Ana+Riswati",
  },
  {
    id: 2,
    author: "Rudi Wijaya",
    date: "27 Mei 2022",
    day: "Jum'at",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
    avatar: "https://avatar.iran.liara.run/public/boy?username=Rudi+Wijaya",
  },
  {
    id: 3,
    author: "Erik Malik",
    date: "26 Mei 2022",
    day: "Kamis",
    content: [
      "Kalimat 1 - Lorem ipsum dolor sit amet consec",
      "Kalimat 2 - Lorem ipsum dolor sit amet consec",
      "Kalimat 3 - Lorem ipsum dolor sit amet consec",
      "Kalimat 4 - Lorem ipsum dolor sit amet consec",
    ],
    avatar: "https://avatar.iran.liara.run/public/boy?username=Erik+Malik",
  },
];

export const onlineUsers: IOnlineUser[] = [
  {
    id: 1,
    first_name: "Jefril",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Jefril",
  },
  {
    id: 2,
    first_name: "Zasami",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Zasami",
  },
  {
    id: 3,
    first_name: "Sam",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Sam",
  },
  {
    id: 4,
    first_name: "Aldo",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Aldo",
  },
  {
    id: 5,
    first_name: "Erwin",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Erwin",
  },
  {
    id: 6,
    first_name: "Arye",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Arye",
  },
  {
    id: 7,
    first_name: "Risya",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Risya",
  },
  {
    id: 8,
    first_name: "Nesha",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Nesha",
  },
  {
    id: 9,
    first_name: "Maya",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Maya",
  },
  {
    id: 10,
    first_name: "Raka",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Raka",
  },
  {
    id: 11,
    first_name: "Diana",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Diana",
  },
  {
    id: 12,
    first_name: "Fajar",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Fajar",
  },
  {
    id: 13,
    first_name: "Gita",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Gita",
  },
  {
    id: 14,
    first_name: "Hendra",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Hendra",
  },
  {
    id: 15,
    first_name: "Intan",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Intan",
  },
  {
    id: 16,
    first_name: "Johan",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Johan",
  },
  {
    id: 17,
    first_name: "Kirana",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Kirana",
  },
  {
    id: 18,
    first_name: "Lucas",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Lucas",
  },
  {
    id: 19,
    first_name: "Mira",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Mira",
  },
  {
    id: 20,
    first_name: "Nathan",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Nathan",
  },
  {
    id: 21,
    first_name: "Olivia",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Olivia",
  },
  {
    id: 22,
    first_name: "Prima",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Prima",
  },
  {
    id: 23,
    first_name: "Qori",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Qori",
  },
  {
    id: 24,
    first_name: "Rini",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Rini",
  },
  {
    id: 25,
    first_name: "Sinta",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Sinta",
  },
  {
    id: 26,
    first_name: "Toni",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Toni",
  },
  {
    id: 27,
    first_name: "Umar",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Umar",
  },
  {
    id: 28,
    first_name: "Vera",
    work_location: "BSD",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Vera",
  },
  {
    id: 29,
    first_name: "Wawan",
    work_location: "Sania",
    avatar: "https://avatar.iran.liara.run/public/boy?username=Wawan",
  },
  {
    id: 30,
    first_name: "Yuni",
    work_location: "WFH",
    avatar: "https://avatar.iran.liara.run/public/girl?username=Yuni",
  },
];

export const notifications: INotification[] = [
  {
    id: 1,
    type: "reimbursement",
    title: "Reimbursement",
    message:
      'Your submission "Lorem ipsum dolor sit amet..." with the total amount of 50,000 has been paid, please check on REMO application. Thank you',
    date: "Today",
    status: "paid",
    read: false,
  },
  {
    id: 2,
    type: "reimbursement",
    title: "Reimbursement",
    message:
      'Your submission "description" has been rejected, please click for details',
    date: "Yesterday",
    status: "rejected",
    read: true,
  },
  {
    id: 3,
    type: "reimbursement",
    title: "Reimbursement",
    message:
      "Your submission will be processed according to the reimbursement timeline. Please wait",
    date: "2022-10-05",
    status: "processed",
    read: false,
  },
  {
    id: 4,
    type: "sickness",
    title: "Sickness",
    message: "Your submission has been approved by the Superior.",
    date: "2022-10-05",
    status: "approved",
    read: false,
  },
  {
    id: 5,
    type: "sickness",
    title: "Sickness",
    message:
      "Your submission has been rejected, please confirm with your Superior.",
    date: "2022-10-05",
    status: "rejected",
    read: true,
  },
  {
    id: 6,
    type: "sickness",
    title: "Sickness",
    message:
      "Your submission is being reviewed to the Superior for the approval process, please wait.",
    date: "2022-10-05",
    status: "reviewed",
    read: true,
  },
  {
    id: 7,
    type: "overtime",
    title: "Overtime",
    message: "Your submission has been approved by the Superior.",
    date: "2022-10-05",
    status: "approved",
    read: true,
  },
  {
    id: 8,
    type: "overtime",
    title: "Overtime",
    message:
      "Your submission has been rejected, please confirm with your Superior.",
    date: "2022-10-05",
    status: "rejected",
    read: false,
  },
  {
    id: 9,
    type: "overtime",
    title: "Overtime",
    message:
      "Your submission is being reviewed to the Superior for the approval process, please wait.",
    date: "2022-10-05",
    status: "reviewed",
    read: true,
  },
  {
    id: 10,
    type: "overtime",
    title: "Overtime",
    message:
      "Your submission is being reviewed to the Superior for the approval process, please wait.",
    date: "2022-10-05",
    status: "reviewed",
    read: true,
  },
];
