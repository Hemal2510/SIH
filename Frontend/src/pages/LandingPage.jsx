import React from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
    const navigate = useNavigate();

    const handleLoginClick = () => {
        navigate("/profile"); // Redirect to profile page
    };

    return (
        <div
            className="relative h-screen w-screen bg-cover bg-center"
            style={{ backgroundImage: "url('/SIH_background2.jpg')" }}
        >
            <div className="absolute inset-0 bg-green-200 bg-opacity-40"></div>
            <div className="absolute inset-0 flex items-center justify-center z-10">
                <Button
                    className="font-bold text-6xl text-green-950 hover:bg-green-200 h-20"
                    variant="ghost"
                    onClick={handleLoginClick}
                >
                    Login
                </Button>
            </div>
        </div>
    );
};

export default LandingPage;
