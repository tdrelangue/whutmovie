import React, { useState } from "react";
import styled from "styled-components";
import darkTheme from "../assets/Color theme";

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh; /* Full viewport height */
  background-color: #333; /* Background color */
  color: white; /* Text color */
  text-align: center;
`;

const CategoriesContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center; /* Center the cards */
  margin: 20px; /* Add some margin around the container */
  padding-top: 80px; /* Space for fixed header height */
`;



const CategorySection = () => {
  
  const categories = [
    {
      name: "Comedy",
      subcategories: ["Romantic Comedy", "Stand-up", "Dark Comedy"],
    },
    {
      name: "Action",
      subcategories: ["Adventure", "Superhero", "Martial Arts"],
    },
    {
      name: "Drama",
      subcategories: ["Historical", "Biographical", "Crime"],
    },
    {
      name: "Horror",
      subcategories: ["Psychological", "Slasher", "Supernatural"],
    },
    {
      name: "Sci-Fi",
      subcategories: ["Space", "Time Travel", "Dystopian"],
    },
    {
      name: "Fantasy",
      subcategories: ["Epic", "Fairy Tale", "Urban Fantasy"],
    },
    {
      name: "Documentary",
      subcategories: ["Nature", "Historical", "Political"],
    },
  ];


  return (
      <CategoriesContainer>
        {/* {categories.map((cat, index) => (
          
        ))} */}
      </CategoriesContainer>
  );
};

const Categories = () => {
    return (
      <PageContainer>
        <CategorySection />
      </PageContainer>
    );
  };

export default Categories;
