export type User = {
  id: number;
  name: string;
};

export type UserDetails = {
  id: number;
  name: string;
  avatar: string;
  details: {
    city: string;
    company: string;
    position: string;
  };
};