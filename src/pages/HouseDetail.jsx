import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DetailHeader from '../components/DetailHeader';
import FamilyTree from '../components/FamilyTree';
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
import { clean } from '../utils/helpers';
import { pushRecent } from '../utils/recent';

export default function HouseDetail() {
  const { id } = useParams();
  const { data: h, loading, error, retry } = useAsync((signal) => getEntry('houses', id, { signal }), [id]);
  useDocumentTitle(h?.name || 'House');

  useEffect(() => {
    if (h) pushRecent({ type: 'houses', id, name: h.name });
  }, [h, id]);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-10">
      {loading && <DetailSkeleton />}
      {error && (
        <ErrorMessage title="Failed to load this house" message={error.message} onRetry={error.status === 404 ? undefined : retry}>
          <Link to="/houses" className="rounded-sm border border-line px-4 py-2 font-semibold hover:border-brass-light">Back to houses</Link>
        </ErrorMessage>
      )}
      {h && (
        <>
          <DetailHeader
            backTo="/houses"
            backLabel="All houses"
            type="houses"
            id={id}
            title={h.name}
            subtitle={h.words ? `“${h.words.replace(/[“”"]/g, '')}”` : h.region}
            visual={<EntityImage type="houses" id={id} name={h.name} credit className="h-28 w-24 sm:h-36 sm:w-32" />}
          />

          <div className="space-y-8">
            <FamilyTree id={id} name={h.name} />
            <Section title="About the house">
              <Facts
                items={[
                  { label: 'Region', value: h.region },
                  { label: 'Founded', value: h.founded },
                  { label: 'Died out', value: h.diedOut },
                  { label: 'Coat of arms', value: h.coatOfArms },
                  { label: 'Seats', value: clean(h.seats) },
                  { label: 'Ancestral weapons', value: clean(h.ancestralWeapons) },
                ]}
              />
            </Section>

            {clean(h.titles).length > 0 && (
              <Section title="Titles"><TagList items={clean(h.titles)} /></Section>
            )}

            {(h.currentLord || h.heir || h.overlord || h.founder) && (
              <Section title="Leadership">
                <Relation label="Current lord" urls={[h.currentLord]} />
                <Relation label="Heir" urls={[h.heir]} />
                <Relation label="Overlord" urls={[h.overlord]} />
                <Relation label="Founder" urls={[h.founder]} />
              </Section>
            )}

            {(clean(h.cadetBranches).length > 0 || clean(h.swornMembers).length > 0) && (
              <Section title="Related">
                <Relation label="Cadet branches" urls={clean(h.cadetBranches)} />
                <Relation label={`Sworn members (${clean(h.swornMembers).length})`} urls={clean(h.swornMembers)} initial={12} />
              </Section>
            )}
          </div>
        </>
      )}
    </div>
  );
}
