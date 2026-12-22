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
    for row in get('data/unaccepted.json')['rows']:
        if 'run_url' not in row:
            continue
        key = row['submission_id']
        assert public[key]['status'] == row['status'] == 'failed'
        url = row['run_url']
        assert re.fullmatch(r'https://github\.com/Layr-Labs/consensus-fast-public/actions/runs/[0-9]+', url)
        logs[key] = dict(url=url, reviewed='failure_excerpt' in row)
    return dict(rows=summaries, archives=archive, logs=logs, dispositions=reviews['dispositions'])
