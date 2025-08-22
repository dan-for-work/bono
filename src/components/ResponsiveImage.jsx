/**
 * ResponsiveImage — компонент для адаптивной загрузки картинок
 *
 * Поддерживает:
 * - Desktop и Mobile версии
 * - avif + png fallback
 * - x1 и x2 (ретина)
 *
 * Пример использования:
 * <ResponsiveImage imgName="images/main/hand/hand-promo" alt="Phone with Wivo app" />
 *
 * Структура папки:
 * /images/hero/hand-promo/
 *   ├── hand-promo.avif
 *   ├── hand-promo@2x.avif
 *   ├── hand-promo.png
 *   ├── hand-promo@2x.png
 *   ├── hand-promo-mob.avif
 *   ├── hand-promo-mob@2x.avif
 *   ├── hand-promo-mob.png
 *   └── hand-promo-mob@2x.png
 */
function ResponsiveImage({ alt, imgName, className = "", priority, role, ...props }) {
  // В папке public/images обязательно должны быть картинки в форматах avif и png, размерах x1 и x2 и mob/pc версии. В общем, 8 изображений на каждую картинку
  const makeSources = (basePath) => ({
    avif: [`${basePath}.avif`, `${basePath}@2x.avif`],
    png: [`${basePath}.png`, `${basePath}@2x.png`],
  });

  // Автоматически создаём mobile и desktop пути
  const mobImgs = makeSources(`${imgName}-mob`);
  const desktopImgs = makeSources(imgName);

  return (
    <picture>
      {/* Mobile AVIF */}
      <source
        srcSet={`${mobImgs.avif[0]} 1x, ${mobImgs.avif[1]} 2x`}
        media="(max-width: 1279px)"
        type="image/avif"
      />
      {/* Desktop AVIF */}
      <source
        srcSet={`${desktopImgs.avif[0]} 1x, ${desktopImgs.avif[1]} 2x`}
        media="(min-width: 1280px)"
        type="image/avif"
      />

      {/* Фолбек — PNG */}
      <img
        src={desktopImgs.png[0]}
        srcSet={`${mobImgs.png[0]}, ${desktopImgs.png[0]}`}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        role={role}
        {...props}
      />
    </picture>
  );
}

export default ResponsiveImage;
