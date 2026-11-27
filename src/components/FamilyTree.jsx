import { lazy, Suspense, useRef } from 'react';
import Section from './Section';

const treeFiles = import.meta.glob('../data/trees/*.json');

function Diagram({ rows, name }) {
  const viewport = useRef(null);
  const people = [...new Set(rows.flatMap(row => row.map(cell => cell[2]).filter(Boolean)))].sort();
  function findPerson(event) {
    const cells = viewport.current.querySelectorAll('.tree-person');
    for (const cell of cells) {
      cell.classList.toggle('tree-match', cell.textContent === event.target.value);
    }
    viewport.current.querySelector('.tree-match')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  return (
    <div>
      <label className="mb-3 inline-flex flex-wrap items-center gap-2 text-sm text-ash">
        Find in tree
        <select onChange={findPerson} className="max-w-full rounded border border-line bg-paper p-2 text-frost">
          <option value="">Select a name</option>
          {people.map(person => <option key={person}>{person}</option>)}
        </select>
      </label>
      <div className="tree-scroll" ref={viewport} role="region" aria-label={`${name} family tree`} tabIndex={0}>
        <table aria-label={`${name} genealogy`}><tbody>
          {rows.map((row, r) => <tr key={r}>
            {row.map(([cols, spans, label, edges, box], c) => {
              const style = {};
              for (const side of edges.split(',').filter(Boolean)) {
                style[`border${side[0].toUpperCase()}${side.slice(1)}`] = '1px solid currentColor';
              }
              if (box) style.border = '1px solid currentColor';
              return <td key={c} colSpan={cols} rowSpan={spans} style={style}>
                {label ? <span className="tree-person">{label}</span> : <span className="tree-space" aria-hidden="true" />}
              </td>;
            })}
          </tr>)}
        </tbody></table>
      </div>
    </div>
  );
}

// Each genealogy loads only when its house is opened.
const diagrams = Object.fromEntries(Object.entries(treeFiles).map(([path, load]) => {
  const id = path.split('/').pop().split('.')[0];
  return [id, lazy(async () => {
    const { default: data } = await load();
    return { default: ({ name }) => <div className="space-y-4">
      {data.families?.map(({ parents, children }) => <div key={parents.join('|')} className="mb-4 border-l-2 border-brass pl-4">
        <p className="font-semibold">{parents.join(' & ')}</p>
        <ul aria-label="Children" className="ml-4 mt-1 list-disc text-ash">{children.map((child, i) => <li key={i}><a className="underline" href={data.sources[child]} target="_blank" rel="noreferrer">{child}</a></li>)}</ul>
      </div>)}
      {data.trees.map((rows, index) => <Diagram key={index} rows={rows} name={name} />)}
      {!data.families && <a href={data.source + '#Family_tree'} className="text-sm text-ash underline" target="_blank" rel="noreferrer">Genealogy from A Wiki of Ice and Fire</a>}
    </div> };
  })];
}));

export default function FamilyTree({ id, name }) {
  const Tree = diagrams[id];
  if (!Tree) return null;
  return <Section title="Family tree"><Suspense fallback={<p>Loading family tree…</p>}>
    <Tree key={id} name={name} />
  </Suspense></Section>;
}
