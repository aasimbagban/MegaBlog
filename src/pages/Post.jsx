import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex flex-col items-center mb-6 relative border border-gray-300 rounded-xl p-4 bg-gray-100 shadow-sm">
                    {post.featuredImage && (
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)}
                            onError={(e) => {
                                const viewUrl = appwriteService.getFileView(post.featuredImage);
                                if (viewUrl && e.currentTarget.src !== viewUrl) {
                                    e.currentTarget.src = viewUrl;
                                }
                            }}
                            alt={post.title}
                            className="rounded-xl max-h-96 w-full object-cover mb-4 shadow"
                        />
                    )}

                    {isAuthor && (
                        <div className="w-full flex justify-end gap-3 mt-2">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-600" className="px-6 py-2 font-medium hover:bg-green-700">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-600" onClick={deletePost} className="px-6 py-2 font-medium hover:bg-red-700">
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
                </div>
                <div className="browser-css text-gray-800 text-lg leading-relaxed">
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    ) : null;
}
