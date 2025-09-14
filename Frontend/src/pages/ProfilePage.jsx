"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import { Checkbox} from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

// Custom Radio component because shadcn Radio not available
function CustomRadio({ value, checked, onChange, children, name }) {
    return (
        <label className="inline-flex items-center space-x-2 cursor-pointer">
            <input
                type="radio"
                className="w-5 h-5 text-green-600 border-green-400 focus:ring-green-500"
                name={name}
                value={value}
                checked={checked}
                onChange={onChange}
            />
            <span>{children}</span>
        </label>
    );
}

const keralaLocations = [
    "Alappuzha", "Thekkady", "Kumarakom", "Munnar", "Poovar", "Munroe Islands",
    "Kochi", "Thiruvananthapuram", "Kollam", "Kozhikode",
];
const cropsList = ["Rice", "Coconut", "Rubber", "Tea", "Banana", "Pepper", "Cashew"];
const climateTypes = ["Hills", "Cold", "Flat land", "Coastal"];
const soilTypes = ["Clay", "Loam", "Sandy", "Laterite"];
const irrigationMethods = ["Well", "Drip Irrigation", "River", "Rainfed"];
const waterSources = ["Well", "River", "Rainwater Harvesting"];
const languages = ["Malayalam", "English"];

export default function FarmerProfilePage() {
    const [form, setForm] = useState({
        name: "",
        location: "",
        farmSize: "",
        cropsGrown: [],
        climateType: "",
        generalTemp: "",
        soilType: "",
        irrigationMethod: "",
        farmingExperience: "",
        waterSources: [],
        usesFertilizer: "No",
        fertilizerTypes: "",
        cropSeason: "",
        preferredLanguage: "Malayalam",
        phoneNumber: "",
    });

    const handleChange = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    // Manual toggle for checkboxes (water sources)
    const handleWaterSourceToggle = (source) => {
        const current = form.waterSources;
        if (current.includes(source)) {
            setForm({ ...form, waterSources: current.filter((s) => s !== source) });
        } else {
            setForm({ ...form, waterSources: [...current, source] });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form submitted:\n" + JSON.stringify(form, null, 2));
        // Connect to backend or state here
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-green-400 via-green-500 to-green-600 flex justify-center items-center p-6">
            <form
                onSubmit={handleSubmit}
                className="bg-green-50 p-8 rounded-lg shadow-lg w-full max-w-lg text-green-900"
            >
                <h1 className="text-3xl font-bold mb-6 text-center">Farmer & Farm Profile</h1>

                <Input
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="mb-4"
                />

                <Select
                    value={form.location}
                    onValueChange={(val) => handleChange("location", val)}
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Location in Kerala" />
                    </SelectTrigger>
                    <SelectContent>
                        {keralaLocations.map((loc) => (
                            <SelectItem key={loc} value={loc}>
                                {loc}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    type="number"
                    placeholder="Farm Size (in acres)"
                    value={form.farmSize}
                    onChange={(e) => handleChange("farmSize", e.target.value)}
                    className="mb-4"
                />

                <Select
                    value={form.cropsGrown}
                    onValueChange={(val) => handleChange("cropsGrown", val)}
                    multiple
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Crops Grown" />
                    </SelectTrigger>
                    <SelectContent>
                        {cropsList.map((crop) => (
                            <SelectItem key={crop} value={crop}>
                                {crop}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={form.climateType}
                    onValueChange={(val) => handleChange("climateType", val)}
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Climate Type" />
                    </SelectTrigger>
                    <SelectContent>
                        {climateTypes.map((clim) => (
                            <SelectItem key={clim} value={clim}>
                                {clim}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    placeholder="General Temperature / Condition"
                    value={form.generalTemp}
                    onChange={(e) => handleChange("generalTemp", e.target.value)}
                    className="mb-4"
                />

                <Select
                    value={form.soilType}
                    onValueChange={(val) => handleChange("soilType", val)}
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Soil Type" />
                    </SelectTrigger>
                    <SelectContent>
                        {soilTypes.map((soil) => (
                            <SelectItem key={soil} value={soil}>
                                {soil}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select
                    value={form.irrigationMethod}
                    onValueChange={(val) => handleChange("irrigationMethod", val)}
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Select Irrigation Method" />
                    </SelectTrigger>
                    <SelectContent>
                        {irrigationMethods.map((method) => (
                            <SelectItem key={method} value={method}>
                                {method}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    type="number"
                    placeholder="Farming Experience (years)"
                    value={form.farmingExperience}
                    onChange={(e) => handleChange("farmingExperience", e.target.value)}
                    className="mb-4"
                />

                <div className="mb-4">
                    <Label className="font-semibold mb-1">Access to Water Sources</Label>
                    <div className="flex flex-col space-y-1">
                        {waterSources.map((ws) => (
                            <label key={ws} className="inline-flex items-center space-x-2 cursor-pointer">
                                <Checkbox
                                    checked={form.waterSources.includes(ws)}
                                    onCheckedChange={() => handleWaterSourceToggle(ws)}
                                />
                                <span>{ws}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="mb-4">
                    <Label className="font-semibold mb-1">Use of Fertilizers or Pesticides?</Label>
                    <div className="flex space-x-4">
                        <CustomRadio
                            name="fertilizer"
                            value="Yes"
                            checked={form.usesFertilizer === "Yes"}
                            onChange={() => handleChange("usesFertilizer", "Yes")}
                        >
                            Yes
                        </CustomRadio>
                        <CustomRadio
                            name="fertilizer"
                            value="No"
                            checked={form.usesFertilizer === "No"}
                            onChange={() => handleChange("usesFertilizer", "No")}
                        >
                            No
                        </CustomRadio>
                    </div>
                </div>

                {form.usesFertilizer === "Yes" && (
                    <Textarea
                        placeholder="Specify Fertilizer/Pesticide Types"
                        value={form.fertilizerTypes}
                        onChange={(e) => handleChange("fertilizerTypes", e.target.value)}
                        className="mb-4"
                    />
                )}

                <Input
                    placeholder="Crop Season or Sowing Month"
                    value={form.cropSeason}
                    onChange={(e) => handleChange("cropSeason", e.target.value)}
                    className="mb-4"
                />

                <Select
                    value={form.preferredLanguage}
                    onValueChange={(val) => handleChange("preferredLanguage", val)}
                    className="mb-4"
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Preferred Language" />
                    </SelectTrigger>
                    <SelectContent>
                        {languages.map((lang) => (
                            <SelectItem key={lang} value={lang}>
                                {lang}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    placeholder="Phone Number (Optional)"
                    value={form.phoneNumber}
                    onChange={(e) => handleChange("phoneNumber", e.target.value)}
                    className="mb-6"
                />

                <Button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white">
                    Submit
                </Button>
            </form>
        </div>
    );
}
