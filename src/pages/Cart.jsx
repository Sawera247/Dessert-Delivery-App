import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { dishes } from "../data/dishes";
import { Link } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  CardMedia,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [quantities, setQuantities] = useState(
    cart.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity || 1 }), {})
  );
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleQuantityChange = (id, change) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + change),
    }));
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (quantities[item.id] || item.quantity || 1),
    0
  );

  const handlePlaceOrder = () => {
    clearCart();
    setOrderPlaced(true);
  };

  const colors = ["#FFF4E6", "#FDE2E4", "#E2ECE9", "#EDE7F6"];

  return (
    <Box sx={{ mt: 14, px: 5 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        Your Cart
      </Typography>

      {orderPlaced ? (
        <Box
          sx={{
            mt: 10,
            textAlign: "center",
            p: 5,
            borderRadius: 3,
            background: "#E8F5E9",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#2E7D32" }}>
            🎉 Order Placed Successfully!
          </Typography>
          <Typography sx={{ mt: 2, fontSize: "18px" }}>
            Your delicious desserts are being prepared 🍰  
            You’ll receive your order within <b>30 minutes</b>.
          </Typography>
          <Link to={"/"}>
            <Button
              variant="contained"
              color="secondary"
              sx={{ mt: 3 }}
              onClick={() => setOrderPlaced(false)}
            >
              Continue Shopping
            </Button>
          </Link>
        </Box>
      ) : cart.length === 0 ? (
        <Typography sx={{ mt: 10, textAlign: "center", fontWeight: 500 }}>
          Your cart is empty 🛒
        </Typography>
      ) : (
        <>
          {cart.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
                border: "1px solid #ddd",
                borderRadius: "10px",
                p: 2,
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <CardMedia
                  component="img"
                  image={`/${item.image}`}
                  alt={item.name}
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 2,
                    objectFit: "contain",
                    backgroundColor: "#fef6e4",
                  }}
                />
                <Box>
                  <Typography sx={{ fontWeight: 500 }}>{item.name}</Typography>
                  <Typography sx={{ fontSize: "14px", color: "#777" }}>
                    Rs.{item.price}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Button
                  variant="text"
                  style={{fontSize: '1.5rem', padding: 0}}
                  onClick={() => handleQuantityChange(item.id, -1)}
                >
                  -
                </Button>
                <Typography>{quantities[item.id] || 1}</Typography>
                <Button
                  variant="text"
                  style={{fontSize: '1.5rem', padding: 0}}
                  onClick={() => handleQuantityChange(item.id, 1)}
                >
                  +
                </Button>
              </Box>

              <Typography>
                Rs.{(item.price || 0) * (quantities[item.id] || 1)}
              </Typography>

              <Button
                variant="outlined"
                color="error"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </Button>
            </Box>
          ))}

          <Box 
            sx={{
              mt: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", sm: "end" },
              textAlign: { xs: "center", sm: "right" },
            }}
          >
            <Typography sx={{ fontWeight: 600, mb: 1 }}>
              Total: Rs.{totalPrice}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 1,
                width: { xs: "100%", sm: "fitContent" },
                justifyContent: { xs: "center", sm: "flex-end" },
              }}
            >
              <Button
                variant="contained"
                color="secondary"
                onClick={clearCart}
                fullWidth={true}
                sx={{ maxWidth: { sm: "150px" } }}
              >
                Clear Cart
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={handlePlaceOrder}
                fullWidth={true}
                sx={{ maxWidth: { sm: "150px" } }}
              >
                Place Order
              </Button>
            </Box>
          </Box>
        </>
      )}

      {!orderPlaced && (
        <Box sx={{ flexGrow: 1, p: 3, mt: 5 }}>
          <Typography
            variant="h6"
            sx={{ textAlign: "center", mb: 3, fontWeight: 600, fontSize: { xs: "1rem", sm: "1.5rem" }}}
          >
            Add More Desserts 🍰
          </Typography>

          <Grid container spacing={3} justifyContent="center">
            {dishes.map((dish, index) => (
              <Grid item xs={12} sm={6} md={4} key={dish.id}>
                <Card
                  sx={{
                    borderRadius: "20px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                    transition: "transform 0.3s",
                    "&:hover": { transform: "scale(1.03)" },
                    background: colors[index % colors.length],
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <Link
                    to={`/product/${dish.id}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Box
                      sx={{
                        height: { xs: "90px", sm: "200px" },
                        width: { xs: "180px", sm: "300px" }, 
                        maxWidth: "300px", 
                        overflow: "hidden",
                        borderTopLeftRadius: "20px",
                        borderTopRightRadius: "20px",
                        mx: "auto",
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={`/${dish.file}`}
                        alt={dish.name}
                        sx={{
                          height: "100%",
                          width: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </Box>

                    <CardContent
                      sx={{
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        gutterBottom
                        variant="h6"
                        sx={{
                          fontWeight: "600",
                          textAlign: "center",
                          color: "#5C4033",
                          fontSize: { xs: "1rem", sm: "1.25rem" }
                        }}
                      >
                        {dish.name}
                      </Typography>
                    </CardContent>
                  </Link>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}
