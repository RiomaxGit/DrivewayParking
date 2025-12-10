import React, { useState } from "react";
import { Plus, X, Clock, Car } from "lucide-react";

export default function DrivewayParking() {
  const [cars, setCars] = useState([
    {
      id: 1,
      name: "Toyota Camry",
      exitTime: "09:00",
      position: "left-1",
      color: "blue",
    },
    {
      id: 2,
      name: "Honda CR-V",
      exitTime: "14:30",
      position: "left-2",
      color: "red",
    },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCar, setNewCar] = useState({
    name: "",
    exitTime: "",
    color: "blue",
  });
  const [draggedCar, setDraggedCar] = useState(null);

  const carColors = {
    blue: {
      bg: "from-blue-500 to-blue-600",
      body: "#3B82F6",
      accent: "#1D4ED8",
    },
    red: { bg: "from-red-500 to-red-600", body: "#EF4444", accent: "#B91C1C" },
    green: {
      bg: "from-green-500 to-green-600",
      body: "#10B981",
      accent: "#047857",
    },
    purple: {
      bg: "from-purple-500 to-purple-600",
      body: "#A855F7",
      accent: "#7C3AED",
    },
    orange: {
      bg: "from-orange-500 to-orange-600",
      body: "#F97316",
      accent: "#C2410C",
    },
    gray: {
      bg: "from-gray-500 to-gray-600",
      body: "#6B7280",
      accent: "#374151",
    },
  };

  const positions = {
    left: ["left-1", "left-2", "left-3"],
    right: ["right-1", "right-2"],
  };

  const addCar = () => {
    if (newCar.name && newCar.exitTime) {
      setCars([
        ...cars,
        {
          id: Date.now(),
          name: newCar.name,
          exitTime: newCar.exitTime,
          color: newCar.color,
          position: null,
        },
      ]);
      setNewCar({ name: "", exitTime: "", color: "blue" });
      setShowAddForm(false);
    }
  };

  const deleteCar = (id) => {
    setCars(cars.filter((car) => car.id !== id));
  };

  const handleDragStart = (e, car) => {
    setDraggedCar(car);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, position) => {
    e.preventDefault();
    if (draggedCar) {
      setCars(
        cars.map((car) =>
          car.id === draggedCar.id ? { ...car, position } : car
        )
      );
      setDraggedCar(null);
    }
  };

  const getCarAtPosition = (position) => {
    return cars.find((car) => car.position === position);
  };

  const unparkedCars = cars.filter((car) => !car.position);

  const CarGraphic = ({ car, size = "normal" }) => {
    const colors = carColors[car.color];
    const scale = size === "small" ? 0.7 : 1;

    return (
      <div className="relative" style={{ transform: `scale(${scale})` }}>
        {/* Car body */}
        <svg
          width="80"
          height="50"
          viewBox="0 0 80 50"
          className="drop-shadow-lg"
        >
          {/* Shadow */}
          <ellipse cx="40" cy="48" rx="30" ry="3" fill="black" opacity="0.2" />

          {/* Main body */}
          <path
            d="M15 30 L15 20 Q15 18 17 18 L25 18 L28 12 Q29 10 31 10 L49 10 Q51 10 52 12 L55 18 L63 18 Q65 18 65 20 L65 30 Q65 32 63 32 L17 32 Q15 32 15 30 Z"
            fill={colors.body}
          />

          {/* Windows */}
          <path
            d="M30 12 L33 18 L47 18 L50 12 Q50 11 49 11 L31 11 Q30 11 30 12 Z"
            fill="#7DD3FC"
            opacity="0.8"
          />

          {/* Wheels */}
          <circle cx="25" cy="32" r="5" fill="#1F2937" />
          <circle cx="25" cy="32" r="3" fill="#4B5563" />
          <circle cx="55" cy="32" r="5" fill="#1F2937" />
          <circle cx="55" cy="32" r="3" fill="#4B5563" />

          {/* Headlights */}
          <circle cx="63" cy="24" r="2" fill="#FDE047" />
          <circle cx="17" cy="24" r="2" fill="#FCA5A5" />

          {/* Door line */}
          <line
            x1="40"
            y1="18"
            x2="40"
            y2="32"
            stroke={colors.accent}
            strokeWidth="1"
            opacity="0.5"
          />
        </svg>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
            <Car className="text-blue-400" size={28} />
            <h1 className="text-2xl font-bold text-white">Driveway Manager</h1>
          </div>
        </div>

        {/* Driveway Visual */}
        <div className="bg-gradient-to-b from-green-700 to-green-800 p-6 rounded-3xl mb-6 shadow-2xl border-4 border-green-900/50 relative overflow-hidden">
          {/* Grass texture overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div
              className="w-full h-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
          </div>

          <div className="flex gap-4 mb-4 relative z-10">
            {/* Left Column - 3 spots */}
            <div className="flex-1 space-y-3">
              {positions.left.map((pos, idx) => {
                const car = getCarAtPosition(pos);
                return (
                  <div
                    key={pos}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, pos)}
                    className={`h-28 rounded-2xl border-3 transition-all duration-300 ${
                      car
                        ? "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl"
                        : "bg-gradient-to-br from-gray-700/30 to-gray-800/30 border-dashed border-gray-500/50 hover:border-gray-400/70 hover:bg-gray-700/40"
                    } flex flex-col items-center justify-center relative overflow-hidden`}
                  >
                    {car ? (
                      <div
                        draggable
                        onDragStart={(e) => handleDragStart(e, car)}
                        className="w-full h-full cursor-move flex flex-col items-center justify-center group"
                      >
                        <CarGraphic car={car} />
                        <div className="absolute bottom-2 left-0 right-0 text-center">
                          <div className="text-white text-xs font-bold px-2 truncate">
                            {car.name}
                          </div>
                          <div className="text-blue-300 text-xs flex items-center justify-center gap-1">
                            <Clock size={10} />
                            {car.exitTime}
                          </div>
                        </div>
                        {/* Drag hint */}
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-1">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="white"
                            >
                              <circle cx="3" cy="3" r="1" />
                              <circle cx="9" cy="3" r="1" />
                              <circle cx="3" cy="6" r="1" />
                              <circle cx="9" cy="6" r="1" />
                              <circle cx="3" cy="9" r="1" />
                              <circle cx="9" cy="9" r="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-gray-400 text-xs font-medium mb-1">
                          Empty Spot
                        </div>
                        <div className="w-12 h-8 border-2 border-dashed border-gray-500/50 rounded mx-auto"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column - Walkway + 2 spots */}
            <div className="flex-1 space-y-3">
              {/* Walkway to house */}
              <div className="h-28 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-700 border-3 border-amber-800 flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)",
                  }}
                ></div>
                <div className="text-4xl mb-1">🚶</div>
                <span className="text-amber-100 text-xs font-bold tracking-wide">
                  WALKWAY
                </span>
              </div>

              {/* Two parking spots */}
              {positions.right.map((pos) => {
                const car = getCarAtPosition(pos);
                return (
                  <div
                    key={pos}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, pos)}
                    className={`h-28 rounded-2xl border-3 transition-all duration-300 ${
                      car
                        ? "bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl"
                        : "bg-gradient-to-br from-gray-700/30 to-gray-800/30 border-dashed border-gray-500/50 hover:border-gray-400/70 hover:bg-gray-700/40"
                    } flex flex-col items-center justify-center relative overflow-hidden`}
                  >
                    {car ? (
                      <div
                        draggable
                        onDragStart={(e) => handleDragStart(e, car)}
                        className="w-full h-full cursor-move flex flex-col items-center justify-center group"
                      >
                        <CarGraphic car={car} />
                        <div className="absolute bottom-2 left-0 right-0 text-center">
                          <div className="text-white text-xs font-bold px-2 truncate">
                            {car.name}
                          </div>
                          <div className="text-blue-300 text-xs flex items-center justify-center gap-1">
                            <Clock size={10} />
                            {car.exitTime}
                          </div>
                        </div>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="bg-white/20 backdrop-blur-sm rounded-full p-1">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="white"
                            >
                              <circle cx="3" cy="3" r="1" />
                              <circle cx="9" cy="3" r="1" />
                              <circle cx="3" cy="6" r="1" />
                              <circle cx="9" cy="6" r="1" />
                              <circle cx="3" cy="9" r="1" />
                              <circle cx="9" cy="9" r="1" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-gray-400 text-xs font-medium mb-1">
                          Empty Spot
                        </div>
                        <div className="w-12 h-8 border-2 border-dashed border-gray-500/50 rounded mx-auto"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Lawn */}
            <div className="w-16 bg-gradient-to-b from-green-600 to-green-700 rounded-2xl border-3 border-green-800 flex flex-col items-center justify-center gap-2 shadow-lg relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.2) 3px, rgba(0,0,0,0.2) 6px)",
                }}
              ></div>
              <span className="text-4xl z-10">🌳</span>
              <span className="text-xs font-bold text-green-900 transform -rotate-90 z-10">
                LAWN
              </span>
            </div>
          </div>

          {/* Main Road */}
          <div className="h-20 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl border-4 border-yellow-500 flex items-center justify-center relative overflow-hidden shadow-2xl">
            {/* Road texture */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 52px)",
              }}
            ></div>
            {/* Road markings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-full h-1 bg-yellow-400 opacity-80"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(0,0,0,0.5) 20px, rgba(0,0,0,0.5) 30px)",
                }}
              ></div>
            </div>
            <span className="text-yellow-400 text-sm font-bold tracking-widest z-10 drop-shadow-lg">
              MAIN ROAD
            </span>
          </div>
        </div>

        {/* Unparked Cars */}
        {unparkedCars.length > 0 && (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 mb-4 border border-white/20">
            <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></div>
              Cars Awaiting Parking
            </h2>
            <div className="space-y-3">
              {unparkedCars.map((car) => (
                <div
                  key={car.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, car)}
                  className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-400/30 rounded-xl p-4 cursor-move flex items-center justify-between hover:border-orange-400/60 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <CarGraphic car={car} size="small" />
                    <div>
                      <div className="font-semibold text-sm text-white">
                        {car.name}
                      </div>
                      <div className="text-xs text-blue-300 flex items-center gap-1">
                        <Clock size={12} />
                        Exits at {car.exitTime}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteCar(car.id)}
                    className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Car Form */}
        {showAddForm ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 mb-4 border border-white/20">
            <h2 className="text-sm font-bold text-white mb-4">Add New Car</h2>
            <input
              type="text"
              placeholder="Car name (e.g., Tesla Model 3)"
              value={newCar.name}
              onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
              className="w-full p-3 bg-white/10 border border-white/30 rounded-xl mb-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all"
            />
            <input
              type="time"
              value={newCar.exitTime}
              onChange={(e) =>
                setNewCar({ ...newCar, exitTime: e.target.value })
              }
              className="w-full p-3 bg-white/10 border border-white/30 rounded-xl mb-3 text-sm text-white focus:outline-none focus:border-blue-400 focus:bg-white/20 transition-all"
            />
            <div className="mb-4">
              <label className="text-xs text-gray-300 mb-2 block">
                Car Color
              </label>
              <div className="flex gap-2">
                {Object.keys(carColors).map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewCar({ ...newCar, color })}
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                      carColors[color].bg
                    } border-2 ${
                      newCar.color === color
                        ? "border-white scale-110"
                        : "border-white/30"
                    } transition-all hover:scale-110`}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={addCar}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg"
              >
                Add Car
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-white/10 backdrop-blur-sm text-white py-3 rounded-xl font-semibold text-sm hover:bg-white/20 transition-all border border-white/30"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-green-600 hover:to-emerald-700 transition-all shadow-xl border border-green-400/30"
          >
            <Plus size={22} />
            Add New Car
          </button>
        )}

        {/* All Cars List */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-5 mt-4 border border-white/20">
          <h2 className="text-sm font-bold text-white mb-4 flex items-center justify-between">
            <span>All Cars</span>
            <span className="bg-blue-500/30 px-3 py-1 rounded-full text-xs">
              {cars.length}
            </span>
          </h2>
          <div className="space-y-3">
            {cars.map((car) => (
              <div
                key={car.id}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <CarGraphic car={car} size="small" />
                  <div>
                    <div className="font-semibold text-sm text-white">
                      {car.name}
                    </div>
                    <div className="text-xs text-gray-300 flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {car.exitTime}
                      </span>
                      <span className="text-gray-500">•</span>
                      <span
                        className={
                          car.position ? "text-green-400" : "text-orange-400"
                        }
                      >
                        {car.position
                          ? car.position.replace("-", " ")
                          : "Not parked"}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteCar(car.id)}
                  className="text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
