import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Box, Grid, TextField, Typography, Stack, Chip } from '@mui/material';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';

const Banner = () => {
    const [text, setText] = useState("");
    const [results, setResults] = useState(null);
    const search = async (value) => {
        setText(value);
        try {
            const { data } = await axios.get(`${import.meta.env.VITE_SERVER_ENDPOINT}/posts/search`, { params: { q: value } });
            setResults(data.posts);
        } catch {
            setResults([]);
        }
    };
    return (
        <>
            <Grid minHeight="92vh" maxWidth="1280px" mx="auto" container spacing={2} justifyContent="center" alignItems="center" >
                <Grid item xs={6} >
                    <Box sx={{ display: "flex", gap: "5px", color: "#797979" }}  >
                        <ConnectWithoutContactIcon />
                        <Typography variant="body1" >Learn together, move forward</Typography>
                    </Box>
                    <Typography
                        sx={{
                            fontFamily: "Platypi",
                            color: "#334155",
                            margin: "5px 0 30px 0"
                        }}
                        variant="h1"
                        component="h1"
                    >Thinkly</Typography>
                    <Typography sx={{ color: "#797979" }} variant="body1">Thinkly helps students share ideas, discuss them with classmates and turn them into action while keeping tasks on track.</Typography>
                    <Box sx={{ margin: "30px 0 35px 0" }}>
                        <form onSubmit={(e) => { e.preventDefault(); search(text); }} >
                            <TextField
                                placeholder="Find a post or topic"
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                sx={{
                                    width: '75%',
                                }}

                            />
                        </form>
                        {results && (results.length ? results.map((post) => (
                            <Box key={post._id} mt={1}><Link to={`/posts/${post._id}`}>{post.title}</Link></Box>
                        )) : <Typography mt={1}>No posts found</Typography>)}
                    </Box>
                    <Stack direction="row" spacing={1}>
                        <Chip onClick={() => search("study-tips")} label="study-tips" sx={{ backgroundColor: "#334155", color: "white", cursor: "pointer" }} />
                        <Chip onClick={() => search("exam-prep")} label="exam-prep" sx={{ backgroundColor: "#334155", color: "white", cursor: "pointer" }} />
                        <Chip onClick={() => search("coding")} label="coding" sx={{ backgroundColor: "#334155", color: "white", cursor: "pointer" }} />
                        <Chip onClick={() => search("projects")} label="projects" sx={{ backgroundColor: "#334155", color: "white", cursor: "pointer" }} />
                        <Chip onClick={() => search("career")} label="career" sx={{ backgroundColor: "#334155", color: "white", cursor: "pointer" }} />
                    </Stack>
                </Grid>
                <Grid item xs={6}>
                    <img style={{ width: "100%" }} src="/images/banner.svg" alt="Thinkly" />
                </Grid>
            </Grid>
        </>
    )
}

export default Banner