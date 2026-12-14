/* eslint-disable react/prop-types */
import { useLayoutEffect, useRef, useState } from 'react';

function SkeletonImage({
    alt,
    className,
    frameStyle,
    height,
    onError,
    onLoad,
    onLoadingChange,
    src,
    width,
    ...imageProps
}) {
    const imageRef = useRef(null);
    const [loadedSrc, setLoadedSrc] = useState(null);
    const loaded = loadedSrc === src;

    useLayoutEffect(() => {
        const imageLoaded = imageRef.current?.complete;
        setLoadedSrc(imageLoaded ? src : null);
        onLoadingChange?.(!imageLoaded);
    }, [src, onLoadingChange]);

    const handleLoad = (event) => {
        setLoadedSrc(src);
        onLoadingChange?.(false);
        onLoad?.(event);
    };

    const handleError = (event) => {
        setLoadedSrc(src);
        onLoadingChange?.(false);
        onError?.(event);
    };

    return (
        <span className={`skeleton-image-frame ${className || ''}`} style={frameStyle} aria-busy={!loaded}>
            {!loaded && <span className="skeleton-image-placeholder" aria-hidden="true" />}
            <img
                {...imageProps}
                ref={imageRef}
                src={src}
                alt={alt}
                className={className}
                width={width}
                height={height}
                onLoad={handleLoad}
                onError={handleError}
            />
        </span>
    );
}

export default SkeletonImage;

export function SkeletonText({ className = '' }) {
    return <span className={`skeleton-text-line ${className}`} aria-hidden="true" />;
}

export function LoadingText({ loading, children, className = '', placeholder }) {
    return (
        <div className={`skeleton-copy-slot ${className}`} aria-busy={loading}>
            <div className={`skeleton-copy-content${loading ? ' is-loading' : ''}`}>
                {children}
            </div>
            {loading && (
                <div className="skeleton-copy-placeholder" aria-hidden="true">
                    {placeholder}
                </div>
            )}
        </div>
    );
}
