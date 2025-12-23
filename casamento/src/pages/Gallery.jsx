export default function Gallery() {
    const photos = [
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1511285560982-1356c11d4606?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1522673607200-1645062cd958?auto=format&fit=crop&q=80&w=800',
    ];

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="font-serif text-3xl md:text-4xl text-wedding-charcoal mb-4">Galeria de Fotos</h1>
                <p className="text-gray-600">Nossos momentos favoritos.</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                {photos.map((src, index) => (
                    <div key={index} className="break-inside-avoid rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                        <img
                            src={src}
                            alt={`Foto ${index + 1}`}
                            className="w-full h-auto hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
