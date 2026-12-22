import React, { useEffect, useRef, useState } from "react";
import { Photography as photographs } from "../constants/photography";

export default function Photography() {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const isOpen = selected !== null;
  const photo = isOpen ? photographs[selected] : null;
  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);
  const move = (amount) =>
    setSelected(
      (index) => (index + amount + photographs.length) % photographs.length,
    );
  return (
    <section
      className="photography"
      id="photography"
      aria-labelledby="photography-title"
    >
      <div className="photography-heading">
        <div>
          <p className="eyebrow">Away from the keyboard</p>
          <h2 id="photography-title">
            A different kind
            <br />
            of <em className="underlined">focus.</em>
          </h2>
        </div>
        <div className="photography-note">
          <span className="photography-flower" aria-hidden="true">
            ✳
          </span>
          <p>
            Light, places, and the little things.
            <br />A few moments through my lens.
          </p>
          <span className="photography-edition">
            PERSONAL PHOTOGRAPHY / SELECTED FRAMES
          </span>
        </div>
      </div>
      <div className="photography-grid" id="photography-gallery">
        {(expanded ? photographs : photographs.slice(0, 6)).map(
          (item, index) => (
            <figure className="photograph" key={item.file}>
              <button
                className="photograph-image"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`View photograph: ${item.title}`}
                aria-haspopup="dialog"
              >
                <img
                  src={`/assets/images/photos/gallery/${item.file}-960.webp`}
                  srcSet={`/assets/images/photos/gallery/${item.file}-480.webp 480w, /assets/images/photos/gallery/${item.file}-960.webp 960w`}
                  sizes="(max-width: 480px) 88vw, (max-width: 760px) 43vw, 30vw"
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="photograph-category">{item.category}</span>
                <span className="photograph-zoom" aria-hidden="true">
                  ↗
                </span>
              </button>
              <figcaption>
                <span className="photograph-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.title}</span>
                <span aria-hidden="true">↗</span>
              </figcaption>
            </figure>
          ),
        )}
      </div>
      <div className="photography-bottom">
        <p>A pause. A perspective. A photograph.</p>
        <button
          className="pill"
          type="button"
          aria-expanded={expanded}
          aria-controls="photography-gallery"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show selected frames" : "View all photographs"}
          <span aria-hidden="true">{expanded ? "−" : "+"}</span>
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="photo-dialog"
        aria-label="Photograph viewer"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
        }}
      >
        {photo && (
          <div className="photo-viewer">
            <div className="photo-viewer-header">
              <span>
                THROUGH MY LENS / {String(selected + 1).padStart(2, "0")} OF{" "}
                {photographs.length}
              </span>
              <button
                className="photo-viewer-close"
                type="button"
                autoFocus
                onClick={() => dialogRef.current.close()}
                aria-label="Close photograph viewer"
              >
                Close ×
              </button>
            </div>
            <img
              className="photo-viewer-image"
              src={`/assets/images/photos/gallery/${photo.file}-1600.webp`}
              width={photo.width}
              height={photo.height}
              decoding="async"
              alt={photo.alt}
            />
            <div className="photo-viewer-bottom">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous photograph"
              >
                ←
              </button>
              <div>
                <span>{photo.category}</span>
                <h3>{photo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photograph"
              >
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
