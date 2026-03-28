import { useState, useEffect } from 'react';
import { supabase } from '../config/supabase';

export const useTractors = () => {
  const [tractors, setTractors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTractors();
  }, []);

  const fetchTractors = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tractors')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Átalakítjuk a formátumot a TractorCard komponenshez
      const formattedData = data.map((tractor) => ({
        id: tractor.id,
        name: tractor.name,
        condition: tractor.condition,
        year: tractor.year,
        power: tractor.power,
        hours: tractor.hours || 0,
        price: tractor.price,
        description: tractor.description,
        features: tractor.features || [],
        image: tractor.image_url,
      }));

      setTractors(formattedData);
    } catch (error) {
      console.error('Hiba a traktorok betöltése során:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { tractors, loading, error, refetch: fetchTractors };
};