import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DetailHeader from '../components/DetailHeader';
import { bookNotes } from '../data/bookNotes';
import Facts from '../components/Facts';
import Section from '../components/Section';
import ErrorMessage from '../components/ErrorMessage';
import { DetailSkeleton } from '../components/Skeletons';
import { Relation } from '../components/ResourceLinks';
import { useAsync } from '../hooks/useAsync';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getEntry } from '../services/api';
import { clean, formatDate, hashString } from '../utils/helpers';
import { pushRecent } from '../utils/recent';

export default function BookDetail() {
  const { id } = useParams();
  const { data: b, loading, error, retry } = useAsync((signal) => getEntry('books', id, { signal }), [id]);
  useDocumentTitle(b?.name || 'Book');

  useEffect(() => {
    if (b) pushRecent({ type: 'books', id, name: b.name });
  }, [b, id]);

  const hue = b ? hashString(b.name) % 360 : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      {loading && <DetailSkeleton />}
      {error && (
        <ErrorMessage title="Failed to load this book" message={error.message} onRetry={error.status === 404 ? undefined : retry}>
          <Link to="/books" className="rounded-sm border border-line px-4 py-2 font-semibold hover:border-brass-light">Back to books</Link>
        </ErrorMessage>
      )}
      {b && (
        <>
          <DetailHeader
            backTo="/books"
            backLabel="All books"
            type="books"
            id={id}
            title={b.name}
            subtitle={clean(b.authors).join(', ')}
            visual={
              <div
                className="flex h-24 w-20 items-end justify-center border-l-8 pb-2 font-display text-2xl font-bold text-frost"
                style={{ backgroundColor: `hsl(${hue} 30% 26%)`, borderColor: `hsl(${hue} 45% 62%)` }}
                aria-hidden="true"
              >
                {b.name.charAt(0)}
              </div>
            }
          />

          <div className="space-y-8">
            {bookNotes[id] && <Section title="About this book">
              <div className="reading">{bookNotes[id].map(text => <p key={text}>{text}</p>)}</div>
            </Section>}
            <Section title="Publication">
              <Facts
                items={[
                  { label: 'Released', value: formatDate(b.released) },
                  { label: 'Pages', value: b.numberOfPages ? String(b.numberOfPages) : '' },
                  { label: 'Publisher', value: b.publisher },
                  { label: 'Country', value: b.country },
                  { label: 'Format', value: b.mediaType },
                  { label: 'ISBN', value: b.isbn },
                ]}
              />
            </Section>

            {clean(b.povCharacters).length > 0 && (
              <Section title="Point-of-view characters">
                <Relation label="The story is told through" urls={clean(b.povCharacters)} />
              </Section>
            )}

            {clean(b.characters).length > 0 && (
              <Section title={`Characters (${clean(b.characters).length})`}>
                <Relation label="Appearing in this book" urls={clean(b.characters)} initial={24} />
              </Section>
            )}
          </div>
        </>
      )}
    </div>
  );
}
