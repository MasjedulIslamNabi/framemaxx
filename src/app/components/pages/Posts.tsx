import { SEO } from '../SEO';
import { PostersSection } from '../sections/PostersSection';

export function Posts() {
  return (
    <>
      <SEO
        title="Posts | FrameMaxx"
        description="Browse FrameMaxx's recent creative posters, social media visuals, and campaign graphics."
        keywords="FrameMaxx posts, creative posters, social media posters, ad visuals"
      />

      {/* Only Posters Grid */}
      <PostersSection />
    </>
  );
}

export default Posts;
