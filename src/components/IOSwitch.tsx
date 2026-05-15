interface IOSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

export function IOSwitch({ checked, onChange, label }: IOSwitchProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 cursor-pointer"
    >
      <div
        className="relative w-12 h-7 rounded-full transition-colors duration-300"
        style={{
          background: checked ? '#34c759' : '#3a3a3c',
          border: checked ? 'none' : '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white transition-transform duration-300"
          style={{
            transform: checked ? 'translateX(20px)' : 'translateX(0)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
          }}
        />
      </div>
      {label && (
        <span className="text-xs text-white/60 font-medium">{label}</span>
      )}
    </button>
  );
}
