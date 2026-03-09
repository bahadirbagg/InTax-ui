"use client"

import { useState } from "react"
import Variant1 from "./variants/Variant1"
import Variant2 from "./variants/Variant2"
import Variant3 from "./variants/Variant3"
import Variant4 from "./variants/Variant4"
import Variant5 from "./variants/Variant5"

export default function PurchasesPage() {
    const [activeUi, setActiveUi] = useState(1)

    return (
        <div className="flex flex-col h-full space-y-4">
            {/* UI SWITCHER TOPBAR */}
            <div className="flex items-center justify-center p-1 mb-2 bg-white/80 rounded-full w-max mx-auto border border-slate-200 shadow-sm backdrop-blur-sm">
                <span className="text-[10px] text-slate-400 font-bold px-2 uppercase tracking-wide">V</span>
                <div className="h-3 w-px bg-slate-200 mx-0.5"></div>
                {['1', '2', '3', '4', '5'].map((num) => (
                    <button
                        key={num}
                        onClick={() => setActiveUi(parseInt(num))}
                        className={`w-6 h-6 mx-0.5 flex items-center justify-center text-[10px] font-bold rounded-full transition-all ${activeUi === parseInt(num)
                            ? "bg-slate-800 text-white shadow-md"
                            : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                            }`}
                    >
                        {num}
                    </button>
                ))}
            </div>

            {/* ACTIVE UI */}
            <div className="flex-1 transition-all duration-300">
                {activeUi === 1 && <Variant1 />}
                {activeUi === 2 && <Variant2 />}
                {activeUi === 3 && <Variant3 />}
                {activeUi === 4 && <Variant4 />}
                {activeUi === 5 && <Variant5 />}
            </div>

            {/* GLOBAL BACKGROUND CATCH FOR VARIANT 2 */}
            {activeUi === 2 && (
                <style dangerouslySetInnerHTML={{
                    __html: `
                    body {
                        background: radial-gradient(circle at 50% 50%, #dcedfa 0%, #eef3f9 60%, #f8fafc 100%) !important;
                    }
                `}} />
            )}

            {/* GLOBAL BACKGROUND CATCH FOR VARIANT 3 */}
            {activeUi === 3 && (
                <style dangerouslySetInnerHTML={{
                    __html: `
                    body {
                        background: 
                            radial-gradient(circle at 5% 5%, #ffc5c2 0%, transparent 20%),
                            radial-gradient(circle at 15% 5%, #a1c4fd 0%, transparent 30%),
                            radial-gradient(circle at 30% 5%, #c2e59c 0%, transparent 35%),
                            radial-gradient(circle at 45% 5%, #fceabb 0%, transparent 30%),
                            #ececed !important;
                        background-attachment: fixed !important;
                    }
                `}} />
            )}

            {/* GLOBAL BACKGROUND CATCH FOR VARIANT 4 */}
            {activeUi === 4 && (
                <style dangerouslySetInnerHTML={{
                    __html: `
                    body {
                        background: #f5f4ff !important;
                    }
                `}} />
            )}
        </div>
    )
}
