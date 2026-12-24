/** NotFound.jsx — for an address that has no page */
import React from 'react';
import { Link } from '../router/router';
import PageHeader from '../ui/PageHeader';

export default function NotFound({ detail = 'There is no page at this address.' }) {
  return (
    <div className="min-h-svh flex flex-col justify-end pb-12">
      <PageHeader voice="Lost in latent space," name="404" lead={detail} />
      <div className="shell flex flex-col sm:flex-row gap-3">
        <Link to="/work" className="btn btn-primary">See the work</Link>
        <Link to="/" className="btn btn-ghost">Go to the home page</Link>
      </div>
    </div>
  );
}
