import React, { useState } from "react";
import { 
  Button, Card, CardActions, CardContent, CardMedia, 
  Typography, Grid, Box 
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const [blogPosts, setBlogPosts] = useState([
    {
      _id: "1",
      category: "Travel",
      title: "Travel the world!!!!!",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" 
    },
    {
      _id: "2",
      category: "Art",
      title: "Art!!!!!!!!!!!!!!!",
      image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8"
    },
    {
      _id: "3",
      category: "Food",
      title: "Food is Art!!!!",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    }
  ]);

  const deletePost = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then(() => {
        setBlogPosts((prev) => prev.filter(post => post._id !== id));
      })
      .catch((err) => {
        console.log("Delete failed, but removing from UI for now");
        setBlogPosts((prev) => prev.filter(post => post._id !== id));
      });
  };

  const updatePost = (post) => {
    navigate("/add", { state: post });
  };

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: "#fff", minHeight: "100vh", pt: 5 }}>
      <Box sx={{ px: { xs: 2, md: 10 } }}>
        <Grid container spacing={3} justifyContent="center">
          {blogPosts.map((post) => (
            <Grid item key={post._id} xs={12} sm={6} md={4}>
              <Card sx={{ 
                borderRadius: "4px", 
                boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <CardMedia
                  component="img"
                  height="220"
                  image={post.image}
                  alt={post.title}
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent sx={{ flexGrow: 1, pb: 0 }}>
                  <Typography variant="caption" sx={{ color: "#b08968", display: "block", mb: 1 }}>
                    {post.category}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 500, color: "#333", fontSize: "1.25rem" }}>
                    {post.title}
                  </Typography>
                </CardContent>
                
                <CardActions sx={{ p: 2, pt: 1, gap: 1 }}>
                  <Button 
                    variant="contained" 
                    onClick={() => deletePost(post._id)}
                    sx={{ backgroundColor: "#9c27b0", '&:hover': { backgroundColor: "#7b1fa2" } }}
                  >
                    DELETE
                  </Button>
                  <Button 
                    variant="contained" 
                    onClick={() => updatePost(post)}
                    sx={{ backgroundColor: "#9c27b0", '&:hover': { backgroundColor: "#7b1fa2" } }}
                  >
                    UPDATE
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;