export default function AppLogo() {
    return (
        <div className="flex items-center gap-3.5 py-0.5">
            <div className="flex aspect-square size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1d4ed8] via-[#1e40af] to-[#0f2963] p-2 shadow-md shrink-0 border border-blue-400/20">
                <img 
                    src="/images/logo/mobilku_logo.png" 
                    alt="Mobilku Logo" 
                    className="size-full object-contain filter drop-shadow brightness-110" 
                />
            </div>
            <div className="flex flex-col text-left">
                <span className="font-heading font-black text-[#0c2356] text-base sm:text-lg tracking-tight leading-none uppercase">
                    MOBILKU
                </span>
                <span className="font-heading font-extrabold text-amber-500 text-[11px] sm:text-xs tracking-wider uppercase leading-tight mt-1">
                    UNS MADIUN
                </span>
            </div>
        </div>
    );
}
