import React from "react";
import { Routes, Route } from "react-router-dom";
import LearnSection from "./components/LearnSection";
import TopicPage from "./components/TopicPage";
import ChapterPage from "./components/ChapterPage";
import Layout from "./components/Layout";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LearnSection />} />
        <Route path="/learn/:topicId" element={<TopicPage />} />
        <Route path="/learn/:topicId/:chapterId" element={<ChapterPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
