export  interface UserData {
  testName: string;
  userRole: string;
  username: string;
  password: string;
  companies: string[];
};

export  interface UserDataItems extends Array<UserData>{}