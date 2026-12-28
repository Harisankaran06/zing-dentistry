'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import BeforeAfterSlider from './BeforeAfterSlider';

const FEATURED_TRANSFORMATIONS = [
  {
    title: 'Teeth Cleaning & Whitening',
    category: 'Teeth Whitening',
    description:
      'Removal of visible tartar buildup and surface staining, followed by professional teeth whitening to help restore a cleaner, brighter natural smile.',
    beforeUrl: '/images/transformations/teeth-whitening-before.jpg',
    afterUrl: '/images/transformations/teeth-whitening-after.jpg',
    beforeAlt:
      'Before teeth cleaning and whitening at Zing Dentistry showing yellowing and tartar buildup along the lower teeth',
    afterAlt:
      'After teeth cleaning and whitening at Zing Dentistry showing clean teeth and a brighter natural shade',
  },
  {
    title: 'Tooth Implant Restoration',
    category: 'Dental Implants',
    description:
      'Replacement of a missing upper front tooth with a custom dental implant crown, restoring smile symmetry, chewing comfort, and natural shade matching.',
    beforeUrl: '/images/transformations/tooth-implant-before.jpg',
    afterUrl: '/images/transformations/tooth-implant-after.jpg',
    beforeAlt:
      'Before dental implant treatment at Zing Dentistry showing a missing upper front tooth',
    afterAlt:
      'After dental implant restoration at Zing Dentistry showing the replaced upper front tooth blended with surrounding teeth',
  },
];

export default function GalleryPreview() {
  const [transformations, setTransformations] = useState(FEATURED_TRANSFORMATIONS);

  useEffect(() => {
    const fetchTransformations = async () => {
      try {
        const { data, error } = await supabase
          .from('transformations')
          .select('title, description, category, before_path, after_path')
          .eq('is_public', true)
          .order('created_at', { ascending: false })
          .limit(6);

        if (!error && data && data.length > 0) {
          const withUrls = data.map((t) => ({
            ...t,
            beforeUrl: supabase.storage.from('patient-images').getPublicUrl(t.before_path).data.publicUrl,
            afterUrl: supabase.storage.from('patient-images').getPublicUrl(t.after_path).data.publicUrl,
          }));
          setTransformations([...FEATURED_TRANSFORMATIONS, ...withUrls]);
        }
      } catch (err) {
        // Keep featured clinic transformations visible if remote fetch fails.
      }
    };
    fetchTransformations();
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {transformations.map((item, idx) => (
          <BeforeAfterSlider
            key={item.id || `${item.title}-${idx}`}
            beforeImage={item.beforeUrl}
            afterImage={item.afterUrl}
            beforeAlt={item.beforeAlt}
            afterAlt={item.afterAlt}
            title={item.title || 'Smile Transformation'}
            category={item.category || 'Cosmetic Care'}
            description={item.description || 'Gentle treatment with natural-looking results.'}
          />
        ))}
      </div>
      <p className="text-center text-xs text-gray-500 pt-2">
        Drag the slider handle left or right to compare Before & After results
      </p>
    </div>
  );
}
