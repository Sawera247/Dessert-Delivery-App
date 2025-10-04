import * as React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import StarIcon from "@mui/icons-material/Star";
import InfoIcon from "@mui/icons-material/Info";
import { dishes } from "../data/dishes";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function ProductDetail() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = dishes.find((d) => d.id === parseInt(id));
  const [description, setDescription] = useState("");
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (dish?.name) {
      fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
          dish.name
        )}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.meals && data.meals.length > 0) {
            setDescription(data.meals[0].strInstructions);
          }
        })
        .catch(() => setDescription(""));
    }
  }, [dish]);

  if (!dish) return <Typography>Product not found</Typography>;

  return (
    <Box sx={{ mt: 12, px: 5 }}>
      {/* Navbar-style Back Link */}
      <Box sx={{ mb: 3 }}>
        <Typography
          onClick={() => navigate(-1)}
          sx={{
            cursor: "pointer",
            color: "#ff4d6d",
            fontWeight: 500,
            display: "inline-flex",
            alignItems: "center",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          ← Back
        </Typography>
      </Box>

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
            width: { xs: "100%", md: "30%" },
            height: { xs: 170, md: 250 },
            borderRadius: 2,
            objectFit: "contain",
            boxShadow: 2,
            backgroundColor: "#fef6e4",
          }}
        />

        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {dish.name}
          </Typography>

          <Typography variant="body2" sx={{ color: "gray", mb: 1 }}>
            Deliciously fresh desserts made with premium ingredients, perfect
            for any sweet craving.
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
            Rs.{dish.price}
          </Typography>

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

          <Link
            to={"/cart"}
            className="buy-btn"
            onClick={() =>
              addToCart({
                id: dish.id,
                name: dish.name,
                price: dish.price,
                image: dish.file,
              })
            }
          >
            Buy now
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
