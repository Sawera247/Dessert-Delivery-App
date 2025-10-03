import * as React from "react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import StarIcon from "@mui/icons-material/Star";
import InfoIcon from "@mui/icons-material/Info";
import { dishes } from "../data/dishes";
import DishCards from "./Dessert";

export default function ProductDetail() {
  const { id } = useParams();
  const dish = dishes.find((d) => d.id === parseInt(id));
  const [description, setDescription] = useState("");
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (dish?.name) {
      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${dish.name}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.meals && data.meals.length > 0) {
            setDescription(data.meals[0].strInstructions);
          }
        })
        .catch(() => {
          setDescription("");
        });
    }
  }, [dish]);

  if (!dish) return <Typography>Product not found</Typography>;

  const randomPrice = Math.floor(Math.random() * (800 - 250 + 1)) + 250;

  return (
    <Box sx={{ mt: 12, px: 5 }}>
      <Box
        sx={{
          display: "flex",
          gap: 4,
          alignItems: "center",
          flexWrap: "wrap",
          mb: 5,
        }}
      >
        <CardMedia
          component="img"
          image={`/${dish.file}`}
          alt={dish.name}
          sx={{
            width: 160,
            height: 160,
            borderRadius: "15px",
            objectFit: "contain",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            backgroundColor: "#fef6e4",
          }}
        />

        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {dish.name} - Special
          </Typography>
          
          <Typography variant="body2" sx={{ color: "gray", mb: 1 }}>
            Deliciously fresh desserts made with premium ingredients, perfect for any sweet craving.
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Rs.{randomPrice}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="body2">
              Rs. 50 delivery • Min. order Rs. 250
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <StarIcon fontSize="small" sx={{ color: "orange" }} />
            <Typography variant="body2">4.5/5 (5000+)</Typography>
            <InfoIcon fontSize="small" sx={{ color: "gray" }} />
            <Typography
              variant="body2"
              sx={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? "Hide info" : "More info"}
            </Typography>
          </Box>

          {showMore && description && (
            <Typography
              variant="body2"
              sx={{
                color: "gray",
                mb: 2,
                whiteSpace: "pre-line",
              }}
            >
              {description}
            </Typography>
          )}

          <Button
            variant="contained"
            color="primary"
            sx={{ borderRadius: "20px", px: 3 }}
          >
            Add to Cart
          </Button>
        </Box>
      </Box>

      <Typography>
        More Desserts You May Like
      </Typography>
      <DishCards />
    </Box>
  );
}
