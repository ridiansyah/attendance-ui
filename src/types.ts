export interface IUserData {
  name: string;
  gender: string;
  position: string;
  office: string;
  member_since: string;
  today_activity: {
    check_in: string | null;
    check_out: string | null;
  };
}

export interface INewsItem {
  id: number;
  author: string;
  date: string;
  day: string;
  content: string[];
  avatar: string;
}

export interface IOnlineUser {
  id: number;
  first_name: string;
  work_location: string;
  avatar: string;
}

export interface INotification {
  id: number;
  type: "reimbursement" | "sickness" | "overtime";
  title: string;
  message: string;
  date: string;
  status: "approved" | "rejected" | "processed" | "reviewed" | "paid";
  read: boolean;
}
