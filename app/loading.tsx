export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-[100]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="text-navy font-medium animate-pulse">Menyiapkan Konten...</p>
      </div>
    </div>
  )
}