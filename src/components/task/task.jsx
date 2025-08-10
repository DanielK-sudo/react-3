import React from "react";
import style from "./Task.module.scss";

export const Task = ({ data }) => {
  const handleBuyClick = () => {
    console.log(`Product ID: ${data.id}, Title: ${data.title}`);
  };

  return (
    <div className={style.task}>
      <img src={data.image} alt={data.title} className={style.image} />
      <h3 className={style.title}>{data.title}</h3>
      <button onClick={handleBuyClick} className={style.button}>
        Buy now
      </button>
    </div>
  );
};
