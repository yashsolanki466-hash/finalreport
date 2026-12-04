import { ArrowUpRight, BedDouble, CalendarDays, IndianRupee, UsersRound } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';

const stats = [
  { label: 'Occupied seats', value: '84 / 105', note: '80% capacity', Icon: BedDouble },
  { label: 'Expiring this week', value: '07', note: 'Renewals to follow up', Icon: CalendarDays },
  { label: "Today's collections", value: '₹18,450', note: 'Across all payment modes', Icon: IndianRupee },
  { label: 'Active students', value: '92', note: 'Currently registered', Icon: UsersRound },
];

const statuses = [
  { name: 'Active member', detail: 'Seat 42 · Full Day', status: 'Paid', className: 'bg-[#e3f0e2] text-[#3e684a]' },
  { name: 'Renewal due', detail: 'Seat 18 · Morning', status: 'Due', className: 'bg-[#fbedd0] text-[#916d25]' },
  { name: 'Expired member', detail: 'Seat 07 · Half Day', status: 'Expired', className: 'bg-[#f7e1dc] text-[#9c493e]' },
];

export function LibraryPatternsDemo() {
  return (
    <div className="page-grid min-h-full space-y-8 rounded-2xl p-1">
      <section className="space-y-2">
        <p className="font-mono-ui text-[10px] uppercase tracking-[.18em] text-muted-foreground">
          Applied examples / Library patterns
        </p>
        <h2 className="font-display text-4xl leading-none text-primary sm:text-5xl">
          Calm operations, clearly composed.
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          A source-backed pilot showing how generic primitives become the metric,
          status, filter, and ledger patterns used by the app.
        </p>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, Icon }) => (
          <Card key={label} className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-primary">
                  <Icon size={16} />
                </span>
              </div>
              <p className="font-display text-3xl leading-none text-primary">{value}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">{note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="flex-row items-end justify-between space-y-0">
            <div>
              <p className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-muted-foreground">
                Directory pattern
              </p>
              <CardTitle className="mt-2 font-display text-2xl text-primary">
                Status rows
              </CardTitle>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-xs">
              View all <ArrowUpRight size={14} />
            </Button>
          </CardHeader>
          <CardContent className="divide-y p-0">
            {statuses.map((item) => (
              <div key={item.name} className="flex items-center gap-3 px-6 py-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d9e4d7] font-display text-sm text-primary">
                  {item.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-primary">{item.name}</p>
                  <p className="mt-0.5 font-mono-ui text-[10px] text-muted-foreground">{item.detail}</p>
                </div>
                <Badge className={`rounded-full border-0 text-[10px] ${item.className}`}>{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardHeader className="flex-row items-end justify-between space-y-0">
            <div>
              <p className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-muted-foreground">
                Ledger pattern
              </p>
              <CardTitle className="mt-2 font-display text-2xl text-primary">
                Recent payments
              </CardTitle>
            </div>
            <Button variant="outline" size="sm">Record payment</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Input className="h-9 bg-muted/60 text-xs" placeholder="Search by name or mobile number" />
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-mono-ui text-[10px] uppercase tracking-wider">Student</TableHead>
                  <TableHead className="font-mono-ui text-[10px] uppercase tracking-wider">Plan</TableHead>
                  <TableHead className="text-right font-mono-ui text-[10px] uppercase tracking-wider">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['Ananya Mehta', 'Monthly', '₹2,400'],
                  ['Rohan Shah', 'Quarterly', '₹6,600'],
                  ['Meera Nair', 'Monthly', '₹2,400'],
                ].map(([name, plan, amount]) => (
                  <TableRow key={name}>
                    <TableCell className="text-xs font-semibold text-primary">{name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{plan}</TableCell>
                    <TableCell className="text-right font-mono-ui text-xs text-primary">{amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-2xl bg-primary text-primary-foreground shadow-sm">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-mono-ui text-[10px] uppercase tracking-[.16em] text-primary-foreground/55">
              Composition rule
            </p>
            <p className="mt-2 font-display text-2xl">Use brass to guide attention, not to decorate everything.</p>
          </div>
          <Button variant="secondary" className="shrink-0 gap-2">
            Read the prompt <ArrowUpRight size={15} />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}