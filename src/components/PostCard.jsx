import React from 'react'
import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                {featuredImage ? (
                    <img 
                      src={appwriteService.getFilePreview(featuredImage)} 
                      onError={(e) => {
                          const viewUrl = appwriteService.getFileView(featuredImage);
                          if (viewUrl && e.currentTarget.src !== viewUrl) {
                              e.currentTarget.src = viewUrl;
                          }
                      }}
                      alt={title} 
                      className='rounded-xl w-full h-48 object-cover' 
                    />
                ) : (
                    <div className='w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 font-medium'>
                        No Image
                    </div>
                )}
            </div>
            <h2 className='text-xl font-bold'>{title}</h2>
        </div>
    </Link>     
  )
}

export default PostCard
