import { lazy, Suspense, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DetailHeader from '../components/DetailHeader';
import Facts from '../components/Facts';
import TagList from '../components/TagList';
import Section from '../components/Section';
import EntityImage from '../components/EntityImage';
import ErrorMessage from '../components/ErrorMessage';
import { DetailSkeleton } from '../components/Skeletons';
import { Relation } from '../components/ResourceLinks';
import { useAsync } from '../hooks/useAsync';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getEntry } from '../services/api';
import { capitalize, characterName, clean } from '../utils/helpers';
import { pushRecent } from '../utils/recent';

const Biography = lazy(() => import('../components/Biography'));

export default function CharacterDetail() {
  const { id } = useParams();
  const { data: c, loading, error, retry } = useAsync((signal) => getEntry('characters', id, { signal }), [id]);
  const name = c ? characterName(c) || 'Unnamed character' : '';
  useDocumentTitle(name || 'Character');

  useEffect(() => {
    if (c) pushRecent({ type: 'characters', id, name });
  }, [c, id, name]);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      {loading && <DetailSkeleton />}
      {error && (
        <ErrorMessage title="Failed to load this character" message={error.message} onRetry={error.status === 404 ? undefined : retry}>
          <Link to="/characters" className="rounded-sm border border-line px-4 py-2 font-semibold hover:border-brass-light">Back to characters</Link>
        </ErrorMessage>
      )}
      {c && (
        <>
          <DetailHeader
            backTo="/characters"
            backLabel="All characters"
            type="characters"
            id={id}
            title={name}
            subtitle={clean(c.aliases).filter((a) => a !== name).slice(0, 3).join(', ')}
            visual={<EntityImage type="characters" id={id} name={name} credit className="character-portrait" />}
          />

          <div className="space-y-8">
            <Suspense fallback={<p className="text-ash">Loading biography…</p>}>
              <Biography id={id} character={c} />
            </Suspense>
            <Section title="Profile">
              <Facts
                items={[
                  { label: 'Gender', value: c.gender },
                  { label: 'Culture', value: capitalize(c.culture) },
                  { label: 'Born', value: c.born },
                  { label: 'Died', value: c.died },
                ]}
              />
            </Section>

            {clean(c.titles).length > 0 && (
              <Section title="Titles"><TagList items={clean(c.titles)} /></Section>
            )}

            {clean(c.aliases).length > 0 && (
              <Section title="Also known as"><TagList items={clean(c.aliases)} /></Section>
            )}

            {(c.father || c.mother || c.spouse || clean(c.allegiances).length > 0) && (
              <Section title="Family and allegiance">
                <Relation label="Father" urls={[c.father]} />
                <Relation label="Mother" urls={[c.mother]} />
                <Relation label="Spouse" urls={[c.spouse]} />
                <Relation label="Sworn to" urls={clean(c.allegiances)} />
              </Section>
            )}

            {(clean(c.tvSeries).length > 0 || clean(c.playedBy).length > 0) && (
              <Section title="In the TV show">
                <Facts items={[{ label: 'Played by', value: clean(c.playedBy) }, { label: 'Seasons', value: clean(c.tvSeries) }]} />
              </Section>
            )}

            {(clean(c.books).length > 0 || clean(c.povBooks).length > 0) && (
              <Section title="In the books">
                <Relation label="Narrator in" urls={clean(c.povBooks)} />
                <Relation label="Appears in" urls={clean(c.books)} />
              </Section>
            )}
          </div>
        </>
      )}
    </div>
  );
}
