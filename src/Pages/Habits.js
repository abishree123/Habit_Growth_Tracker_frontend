import React from "react-router-dom";
import HabitsCard from "./HabitsCard";

const habitsData = [
  {
    info: {
      id: 1,
      name: "Drink Water",
      cloudinaryImageId: "water"
    }
  },
  {
    info: {
      id: 2,
      name: "Morning Walk",
      cloudinaryImageId: "walk"
    }
  },
  {
    info: {
      id: 3,
      name: "Read Book",
      cloudinaryImageId: "book"
    }
  }
];

const Habits = () => {
  return (
    <div className="habitsContainer">
      <h1>My Habits</h1>
      <div className="habitsGrid">
        {habitsData.map((item) => (
          <HabitsCard key={item.info.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Habits;
