import { useEffect, useState } from 'react';

const availableCats = [
  { id: 1, name: 'Whiskers', breed: 'Siamese', age: '2' },
  { id: 2, name: 'Mittens', breed: 'Persian', age: '2' },
  { id: 3, name: 'Shadow', breed: 'Bengal', age: '1' },
  { id: 4, name: 'Pumpkin', breed: 'Abyssinian', age: '3' },
  { id: 5, name: 'Luna', breed: 'Sphynx', age: '4' },
  { id: 6, name: 'Simba', breed: 'Birman', age: '2' },
  { id: 7, name: 'Mittens II', breed: 'Peterbald', age: '1' },
];

const BREEDS = ['All Breeds', 'Sphynx', 'Peterbald', 'Birman', 'Abyssinian', 'Persian', 'Bengal', 'Siamese'];

export default function AvailableCats() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBreed, setSelectedBreed] = useState('All Breeds');
  const [searchName, setSearchName] = useState('');

  useEffect(() => {
    // Fetch cat images from an API endpoint and assign it to the availableCats list
    const fetchCatImages = async () => {
      try {
        const responses = await Promise.all(
          availableCats.map(() =>
            fetch('https://api.thecatapi.com/v1/images/search').then((res) =>
              res.json()
            )
          )
        );
        const catsWithImages = availableCats.map((cat, index) => ({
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
  }, []);

  // Filter cats based on breed and name
  const filteredCats = cats.filter((cat) => {
    const breedMatch = selectedBreed === 'All Breeds' || cat.breed === selectedBreed;
    const nameMatch = cat.name.toLowerCase().includes(searchName.toLowerCase());
    return breedMatch && nameMatch;
  });

  return (
    <section className="text-center mt-4">
      <h2>Available Cats</h2>
      <p>Meet our adorable cats looking for their forever home!</p>

      <div className="filters-section" style={{ marginBottom: '2em', textAlign: 'left', maxWidth: '600px', margin: '0 auto 2em' }}>
        <div style={{ marginBottom: '1em' }}>
          <label htmlFor="breed-filter" style={{ display: 'block', marginBottom: '0.5em', fontWeight: 'bold' }}>
            Filter by Breed:
          </label>
          <select
            id="breed-filter"
            value={selectedBreed}
            onChange={(e) => setSelectedBreed(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5em',
              fontSize: '1em',
              borderRadius: '4px',
              border: '1px solid #ddd',
            }}
          >
            {BREEDS.map((breed) => (
              <option key={breed} value={breed}>
                {breed}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="name-search" style={{ display: 'block', marginBottom: '0.5em', fontWeight: 'bold' }}>
            Search by Name:
          </label>
          <input
            id="name-search"
            type="text"
            placeholder="Enter cat name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5em',
              fontSize: '1em',
              borderRadius: '4px',
              border: '1px solid #ddd',
            }}
          />
        </div>
      </div>

      {loading ? (
        <p className="text-center">Loading available cats...</p>
      ) : (
        <>
          <p style={{ color: '#666', marginBottom: '1em' }}>
            Showing {filteredCats.length} of {cats.length} cats
          </p>
          {filteredCats.length === 0 ? (
            <p style={{ color: '#999' }}>No cats match your filters. Try adjusting your search.</p>
          ) : (
            <div className="cats-container">
              {filteredCats.map((cat) => (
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
        </>
      )}
    </section>
  );
}
