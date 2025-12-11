import { useNavigate } from "react-router-dom";

const HabitsCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div
      className="habitsCard"
      onClick={() => navigate(`/habits/${item.id}`)}
    >
      <img 
        src={item.image ? item.image : "/images/default.png"} 
        alt={item.name} 
      />
      <h3>{item.name}</h3>
    </div>
  );
};

export default HabitsCard;
