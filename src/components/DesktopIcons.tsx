export function DesktopIcons() {
  const icons = [
    { name: 'My Computer', icon: '🖥️' },
    { name: 'Recycle Bin', icon: '🗑️' },
    { name: 'Network', icon: '🌐' },
    { name: 'README.txt', icon: '📄' },
  ]

  return (
    <div className="absolute top-4 left-4 flex flex-col gap-4">
      {icons.map((item) => (
        <div
          key={item.name}
          className="flex flex-col items-center w-16 cursor-pointer group"
        >
          <div className="text-3xl group-hover:scale-110 transition-transform">
            {item.icon}
          </div>
          <span className="text-white text-xs text-center mt-1 px-1 group-hover:bg-win95-teal">
            {item.name}
          </span>
        </div>
      ))}
    </div>
  )
}
