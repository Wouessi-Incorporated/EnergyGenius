
export default function Logo({compact=false}:{compact?:boolean}){
  return (
    <div className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-lg bg-egNavy flex items-center justify-center text-white font-black">EG</div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-black text-egNavy">Energy Genius</div>
          <div className="text-xs text-gray-500">EnergyGenius.Africa</div>
        </div>
      )}
    </div>
  );
}
