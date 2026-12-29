# Atomic Design structure

- `atoms/`: smallest reusable visual elements, such as brand marks and price typography.
- `molecules/`: small combinations of atoms, such as section headings and price cards.
- `organisms/`: complete page sections, such as the information header and pricing section.
- `templates/`: page-level composition without route metadata. `SiteShell` wraps every KENTY CREATIVE page; the fictional demo brands must not use it.
- `ui/`: framework-provided primitive controls shared by atoms and molecules.

Route files under `app/` contain routing and metadata only where a matching template exists. Domain data and types live in `data/` and `types/` so components stay focused on presentation.

## Styles

- `app/globals.css` holds the shared colour tokens. Only rules under `.site` (added by `SiteShell`) style KENTY CREATIVE pages, so the demos keep their own look.
- `app/home.module.css` is for the home page; `app/info.module.css` is shared by services, works and privacy.
- `case-mock` draws one layout twice, as a wireframe and as the finished design. Its sizes are in `em`, where `1em` is 1% of the frame width.
