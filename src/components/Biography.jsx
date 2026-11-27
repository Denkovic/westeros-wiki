import { lazy, Suspense } from 'react';
import { stories } from '../data/characterStories';
import { characterName, clean } from '../utils/helpers';
import Section from './Section';

const join = values => new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(values);
function Narrative({ character, id, data = {} }) {
  const name = characterName(character) || 'This character';
  const story = stories[id] || [];
  const titles = clean(character.titles);
  const houses = data.houses?.length ? data.houses : data.Allegiance || [];
  const family = [];
  if (data.Father?.length) family.push(`The recorded father of ${name} is ${join(data.Father)}.`);
  if (data.Mother?.length) family.push(`The recorded mother is ${join(data.Mother)}.`);
  if (data.Spouse?.length) family.push(`The marriage record lists ${join(data.Spouse)}.`);
  if (data.Issue?.length) family.push(`The family line continues through ${join(data.Issue)}.`);
  const background = [];
  if (!character.name && name !== 'This character') background.push(`The books identify this character by the name “${name}”.`);
  if (data.Born?.length) background.push(`The birth record for ${name} gives ${data.Born.join(', ')}.`);
  if (character.culture) background.push(`The character register places ${name} within the ${character.culture.trim()} culture.`);
  if (houses.length) background.push(`${name} is associated with ${join(houses)}.`);
  if (titles.length) background.push(`Recorded titles include ${join(titles)}.`);
  const aliases = clean(character.aliases).filter(alias => alias !== name).slice(0, 3);
  if (!story.length && aliases.length) background.push(`Other names used for ${name} include ${join(aliases)}.`);
  const books = data.books || [];
  const perspective = data.pov || [];
  const reading = [];
  if (perspective.length) reading.push(`Readers experience events from ${name}’s point of view in ${join(perspective)}.`);
  if (books.length) reading.push(`The book index ${perspective.length ? 'also ' : ''}records ${name} in ${join(books)}.`);
  const actors = clean(character.playedBy);
  const screen = data.screen;
  return <>
    <Section title="Biography">
      <div className="reading">
        {story.map(text => <p key={text}>{text}</p>)}
        {!story.length && data.intro && <p>{data.intro}</p>}
        {background.length > 0 && <p>{background.join(' ')}</p>}
        {family.length > 0 && <p>{family.join(' ')}</p>}
        {reading.length > 0 && <p>{reading.join(' ')}</p>}
        {data.source && <p><a className="text-sm text-ash underline" href={data.source} target="_blank" rel="noreferrer">Read the character history at A Wiki of Ice and Fire</a></p>}
      </div>
    </Section>
    {(screen || actors.length > 0) && <Section title="On screen"><div className="reading">
      {actors.length > 0 && <p>{join(actors)} {actors.length === 1 ? 'portrays' : 'portray'} {name} in the television adaptation.</p>}
      {screen && <p>{screen.name} first appears in “{screen.first[0]}”{screen.first[1] ? `, in a scene at ${screen.first[1]}` : ''}.
        {screen.count > 1 && ` The episode scene index follows this character across ${screen.count} episodes, through “${screen.last[0]}”.`}</p>}
      {screen && <a href="https://github.com/jeffreylancaster/game-of-thrones" className="text-sm text-ash underline" target="_blank" rel="noreferrer">Episode scene index</a>}
    </div></Section>}
  </>;
}

const batches = Object.fromEntries(Object.entries(import.meta.glob('../data/biographies/*.json')).map(([path, load]) => {
  const index = path.split('/').pop().split('.')[0];
  return [index, lazy(async () => {
    const { default: entries } = await load();
    return { default: props => <Narrative {...props} data={entries[props.id]} /> };
  })];
}));

export default function Biography({ character, id }) {
  const Batch = batches[Math.floor((Number(id) - 1) / 100)] || Narrative;
  return <Suspense fallback={<p className="text-ash">Loading biography…</p>}><Batch character={character} id={id} /></Suspense>;
}
