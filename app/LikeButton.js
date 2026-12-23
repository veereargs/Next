"use client";
import { useState } from "react";

export default function LikeButton() {
    const [letLikikes, ses] = useState(0);
    return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;
}