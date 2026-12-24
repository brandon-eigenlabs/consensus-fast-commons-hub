"""Reader data projected from the selected edition's signed review files."""
import re


def submission_reviews(get, edition):
    reviews = get('data/submission-triage.json')
    assert reviews['schema'] == 'consensusfast-submission-triage/1'
    assert reviews['edition'] == f'{edition:03}'
    scores = get('scores.json')
    assert reviews['captured'] == scores['captured']
    public = {r['id']: r for r in scores['rows']}
    studies = {r['id'] for r in get('studies.json')}
    summaries = {r['id']: r for r in reviews['rows']}
    assert public.keys() <= summaries.keys() | studies
    assert summaries.keys() <= public.keys() and len(summaries) == len(reviews['rows'])
    archive = reviews['archives']
    assert archive.keys() <= public.keys()
    assert all(re.fullmatch('[0-9]{3}', tag) and int(tag) < edition for tag in archive.values())
    logs = {}
    outcomes = get('data/unaccepted.json')
    by_id = {}
    if edition >= 33:
        credits = get('data/submission-credits.json')
        assert credits['schema'] == 'yukon-commons-submission-credits/1'
        assert all(credits[k] == outcomes[k] for k in ('challenge', 'captured_at', 'licence', 'rights_notice'))
        ids = {r['submission_id'] for r in outcomes['rows']}
        assert ids == {k for k, v in public.items() if v['status'] != 'accepted'}
        assert ids == {r['submission_id'] for r in credits['rows']}
        assert len(ids) == len(credits['rows']) == len(outcomes['rows'])
        for row in credits['rows']:
            key = row['submission_id']
            assert public[key]['status'] == row['status']
            by_id[key] = {k: row[k] for k in ('submitted_by', 'coauthors')}
        accepted = reviews['accepted_credits']
        assert accepted.keys() == public.keys() - ids
        by_id.update(accepted)
        for credit in by_id.values():
            assert set(credit) == {'submitted_by', 'coauthors'} and isinstance(credit['coauthors'], list)
            for handle in [credit['submitted_by'], *credit['coauthors']]:
                assert handle is None or re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9-]{0,38}', handle)
    for row in outcomes['rows']:
        if 'run_url' not in row:
            continue
        key = row['submission_id']
        assert public[key]['status'] == row['status'] == 'failed'
        url = row['run_url']
        assert re.fullmatch(r'https://github\.com/Layr-Labs/consensus-fast-public/actions/runs/[0-9]+', url)
        logs[key] = dict(url=url, reviewed='failure_excerpt' in row)
    return dict(credits=by_id, rows=summaries, archives=archive, logs=logs, dispositions=reviews['dispositions'])
