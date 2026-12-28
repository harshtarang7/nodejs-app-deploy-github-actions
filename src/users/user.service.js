const usersData = [
  {
    id: 1,
    name: "baba",
    location: "jodhpur",
  },
  {
    id: 2,
    name: "harsh",
    location: "Bangalore",
  },
  {
    id: 3,
    name: "sharma",
    location: "UK",
  },
  {
    id: 4,
    name: "rohan",
    location: "himachal",
  },
  {
    id: 5,
    name: "sarah",
    location: "USA",
  },
];

export function getUserData() {
  try {
    return usersData;
  } catch (error) {
    console.log(error);
  }
}

export function getUserById(id) {
  try {
      const user = usersData.find((user) => user.id === Number(id));
      
      if(!user){
          throw new Error("No user found");
      }
      return user
  } catch (error) {
    throw error;
  }
}
