import { useState, useEffect } from "react";
import "./App.css";

export const App = () => {
  const [threads, setThreads] = useState([]);
  useEffect(() => {
    // APIからデータ取得
    const fetchThreads = async () => {
      const res = await fetch("https://railway.bulletinboard.techtrain.dev/threads");
      const data = await res.json();
      setThreads(data); // 取得したデータをstateに反映
    };
    fetchThreads();
  }, []); // ← 初回だけフェッチする
  return (
    <>
      <h1>スレッド一覧</h1>
      <div>
        <ul>
          {threads.map((item, index) => (
            <li key={index}>{item.title}</li>
          ))}
        </ul>
      </div>
    </>
  );
};
