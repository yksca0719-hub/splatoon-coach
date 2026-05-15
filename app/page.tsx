export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-8">
        Splatoon AI Coach
      </h1>

      <p className="mb-8 text-gray-300">
        試合動画をアップロードしてAI分析
      </p>

      <input
        type="file"
        accept="video/*"
        className="mb-4"
      />

      <button className="bg-green-500 px-6 py-3 rounded-xl text-black font-bold">
        分析開始
      </button>
    </main>
  )
}