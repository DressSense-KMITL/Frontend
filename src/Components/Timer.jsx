'use client';
import React, { useState, useEffect } from "react";

const Timer = () => {
    const [time, setTime] = useState(5*60);  // ⏳ ค่าเริ่มต้นเป็น 5 นาที
    const [isRunning, setIsRunning] = useState(false);
    const [inputTime, setInputTime] = useState(5); // 📝 ใช้เก็บค่าที่ผู้ใช้กรอก

    useEffect(() => {
        let timer;
        if (isRunning && time > 0) {
            timer = setInterval(() => {
                setTime((prevTime) => prevTime - 1);
            }, 1000);
        } else if (time === 0) {
            setIsRunning(false); // 🛑 หยุดเมื่อถึง 0
        }
        return () => clearInterval(timer); // ✅ ล้าง interval เมื่อ component ถูก unmount
    }, [isRunning, time]);

    // ฟังก์ชันเริ่มจับเวลา
    const startTimer = () => {
        if (time > 0) setIsRunning(true);
    };

    // ฟังก์ชันหยุดจับเวลา
    const pauseTimer = () => {
        setIsRunning(false);
    };

    // ฟังก์ชันรีเซ็ตเวลา
    const resetTimer = () => {
        setIsRunning(false);
        setTime(inputTime*60); // ⏪ รีเซ็ตเป็นเวลาที่ตั้งไว้
    };

    // ฟังก์ชันตั้งค่าเวลาตามที่ผู้ใช้กรอก
    const handleSetTime = (e) => {
        let newTime = parseInt(e.target.value, 10);
        if (!isNaN(newTime) && newTime >= 0) {
            setInputTime(newTime);
            setTime(newTime*60);
        }
    };

    // ✅ แปลงวินาทีเป็นรูปแบบ MM:SS
    const formatTime = () => {
        const minutes = Math.floor(time / 60).toString().padStart(2, "0");
        const seconds = (time % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    };

    return (
        <div className="flex flex-col items-center gap-4 p-6 bg-slate-900 text-white rounded-lg">
            <h2 className="text-2xl font-bold">⏳ Timer Setting</h2>
            <p className="text-4xl font-semibold">{formatTime()} min</p>

            <div className="flex gap-2">
                <button onClick={startTimer} className="px-4 py-2 bg-[#3872d1] hover:bg-[#2a5499] rounded-md">Start</button>
                <button onClick={pauseTimer} className="px-4 py-2 bg-[#cba239] hover:bg-[#96782b] rounded-md">Stop</button>
                <button onClick={resetTimer} className="px-4 py-2 bg-[#a42255] hover:bg-[#801b42] rounded-md">Reset</button>
            </div>

            <div className="flex items-center gap-2">
                <input 
                    type="number"
                    value={inputTime}
                    onChange={handleSetTime}
                    className="px-3 py-2 text-black rounded-md"
                />
                <button onClick={resetTimer} className="px-4 py-2 border hover:bg-indigo-900 rounded-md">SET</button>
            </div>
        </div>
    );
};

export default Timer;

