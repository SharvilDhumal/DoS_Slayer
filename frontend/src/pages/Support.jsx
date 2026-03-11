import React from 'react';
import { Mail, Phone, MessageSquare, Clock, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

const Support = () => {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Customer Support</h1>
        <p className="text-sm text-slate-500 mt-1">We're here to help you 24/7 with any issues or questions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-blue-50 p-3 rounded-xl text-banking-primary group-hover:bg-banking-primary group-hover:text-white transition-colors">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Call Us</h3>
                <p className="text-slate-500 text-sm">Immediate assistance</p>
              </div>
            </div>
            <p className="text-slate-700 text-sm mb-6 leading-relaxed">
              Our customer service representatives are available directly by phone. Wait times are currently under 5 minutes.
            </p>
            <p className="text-2xl font-bold tracking-tight text-banking-primary mb-2">1-800-SECURE-BNK</p>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              <Clock size={14} /> Available 24/7
            </div>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-blue-50 p-3 rounded-xl text-banking-primary">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Email Support</h3>
                <p className="text-slate-500 text-sm">For non-urgent inquiries</p>
              </div>
            </div>
            <p className="text-slate-700 text-sm mb-6 leading-relaxed">
              Send us an email and our dedicated team will get back to you within 24 hours with a comprehensive resolution.
            </p>
            <a href="mailto:support@securebank.demo" className="text-lg font-bold tracking-tight text-banking-primary hover:underline">
              support@securebank.demo
            </a>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 border-orange-200">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="bg-orange-50 p-4 rounded-full text-orange-500 shrink-0">
                <AlertTriangle size={32} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Report Fraud or Outages</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Experiencing website slowness or seeing unauthorized transactions? Our fraud department handles critical security 
                  issues like Denial-of-Service (DoS) attacks and account compromises. Real banking applications employ Web 
                  Application Firewalls (WAF), rate limiting, and CDN protections to mitigate volumetric attacks.
                </p>
                <button className="text-sm font-semibold text-orange-600 hover:text-orange-700">
                  Read our Security Guidelines &rarr;
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Support;
