import { useEffect, useState } from 'react';

const featuredCats = [
  { id: 1, name: 'Whiskers', breed: 'Siamese', age: '2' },
  { id: 2, name: 'Mittens', breed: 'Persian', age: '2' },
  { id: 3, name: 'Shadow', breed: 'Bengal', age: '1' },
];

export default function Home() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatImages = async () => {
      try {
        const responses = await Promise.all(
          featuredCats.map(() =>
            fetch('https://api.thecatapi.com/v1/images/search').then((res) =>
              res.json()
            )
          )
        );

        const catsWithImages = featuredCats.map((cat, index) => ({
          ...cat,
          image: responses[index][0].url,
        }));

        setCats(catsWithImages);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching cat images:', error);
        setLoading(false);
      }
    };

    fetchCatImages();
  }, []); // Fixed: Added dependency array to prevent infinite loop

  return (
    <>
      <section className="text-center mt-4">
        <h2>Welcome to Purrfect Adoption</h2>
        <p>
          Find your perfect feline companion! We provide loving homes for cats in need. 
          Explore our available cats and join our adoption community today.
        </p>
      </section>

      <section className="mt-5">
        <h2>Featured Cats</h2>
        {loading ? (
          <p className="text-center">Loading featured cats...</p>
        ) : (
          <div className="cats-container">
            {cats.map((cat) => (
              <div key={cat.id} className="cat-card">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="img-fluid"
                />
                <div className="cat-info">
                  <h3 className="h5 mb-1">{cat.name}</h3>
                  <p className="mb-1"><strong>Breed:</strong> {cat.breed}</p>
                  <p className="mb-0">Age: {cat.age} years</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
