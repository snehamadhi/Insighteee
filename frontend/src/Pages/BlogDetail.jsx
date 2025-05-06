import { useParams } from "react-router-dom";

const BlogDetail = () => {
  const { id } = useParams();

  // For now, just display the blog ID
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold text-purple-800 mb-4">Blog Detail Page</h1>
      <p className="text-lg">Showing content for blog: {id}</p>
    </div>
  );
};

export default BlogDetail;
