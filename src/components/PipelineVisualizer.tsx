import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, RotateCw, CheckCircle2, ChevronRight, Activity, 
  Database, ShieldCheck, Cpu, Terminal, Filter, Settings, Flame 
} from 'lucide-react';

interface LogMessage {
  id: string;
  time: string;
  type: 'info' | 'success' | 'warn';
  message: string;
}

export default function PipelineVisualizer() {
  const [pipelineType, setPipelineType] = useState<'healthcare' | 'financial'>('healthcare');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1); // -1 = idle, 0 = ingest, 1 = bronze, 2 = silver, 3 = gold, 4 = consume
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [processingStats, setProcessingStats] = useState({
    throughput: 0,
    recordsCount: 0,
    activeSparkThreads: 0,
    dataMaskedCount: 0
  });

  const runSampleLogs = [
    // Step 0: Source/Kafka Ingestion
    {
      step: 0,
      logs: [
        { type: 'info', message: 'Initializing Spark session connection to Kafka broker: 10.200.4.15:9092' },
        { type: 'info', message: 'Consuming raw stream from topic: metlife-claims-claimsfeed-v1' },
         { type: 'success', message: 'Connection established. Ingesting semi-structured JSON messages.' }
      ],
      stats: { throughput: 3120, recordsCount: 3120, activeSparkThreads: 16, dataMaskedCount: 0 }
    },
    // Step 1: Bronze (Raw Store)
    {
      step: 1,
      logs: [
        { type: 'info', message: 'Ingesting stream to Delta raw partition: /mnt/raw/claims/year=2026/month=06' },
        { type: 'success', message: 'Bronze table updated. Data schema parsed. Writing raw audit metadata.' }
      ],
      stats: { throughput: 4250, recordsCount: 7370, activeSparkThreads: 32, dataMaskedCount: 0 }
    },
    // Step 2: Silver (Filtered & Masked)
    {
      step: 2,
      logs: [
        { type: 'info', message: 'De-duplicating claims based on transactionId and timestamp window (10 mins).' },
        { type: 'info', message: 'Analyzing metadata for PHI/PII classification (HIPAA standards Compliance)' },
        { type: 'warn', message: 'Identified 514 patient_ssn fields. Applying Cryptographic Hash-HMAC SHA-256 masking.' },
        { type: 'success', message: 'Great Expectations suite passed: No null pointers, schema validated.' }
      ],
      stats: { throughput: 3820, recordsCount: 7215, activeSparkThreads: 32, dataMaskedCount: 514 }
    },
    // Step 3: Gold (Curated Business Matrix)
    {
      step: 3,
      logs: [
        { type: 'info', message: 'Applying Spark SQL Transformations: Computing running member risk indices.' },
        { type: 'info', message: 'Updating Star Schema Dim_Member and Fact_Claims tables using Merge-Into Delta logic.' },
        { type: 'success', message: 'Gold aggregation completed. Recalculating indexes and updating statistics.' }
      ],
      stats: { throughput: 5610, recordsCount: 7192, activeSparkThreads: 24, dataMaskedCount: 514 }
    },
    // Step 4: Consumed (Reporting & AI)
    {
      step: 4,
      logs: [
        { type: 'success', message: 'Pushing curated incremental changes to Snowflake analytics schema & Microsoft Fabric.' },
        { type: 'success', message: 'Triggering LangChain / Azure OpenAI inference prompt pipeline for risk analysis.' },
        { type: 'success', message: 'Pipeline run fully complete. End-to-end latency: 284ms. 100% compliant!' }
      ],
      stats: { throughput: 0, recordsCount: 7192, activeSparkThreads: 0, dataMaskedCount: 514 }
    }
  ];

  const financialRunLogs = [
    {
      step: 0,
      logs: [
        { type: 'info', message: 'Opening AWS Glue Kinesis Client connection to consumer group cardholder-activity-group' },
        { type: 'info', message: 'Consuming credit card transactions feed: capitalone-auth-stream-v3' },
        { type: 'success', message: 'Consuming 5240 events per second. Reading data schema successfully.' }
      ],
      stats: { throughput: 5240, recordsCount: 5240, activeSparkThreads: 24, dataMaskedCount: 0 }
    },
    {
      step: 1,
      logs: [
        { type: 'info', message: 'Writing incoming Parquet files into Databricks Delta raw zone base path "s3://capitalone-datalake/bronze/auth_logs/"' },
        { type: 'success', message: 'Delta Table write completed. Partitioned by transaction_date_utc.' }
      ],
      stats: { throughput: 5880, recordsCount: 11120, activeSparkThreads: 48, dataMaskedCount: 0 }
    },
    {
      step: 2,
      logs: [
        { type: 'info', message: 'Running Silver sanitization Spark jobs. Recasting timestamps to UTC, cleansing corrupted records.' },
        { type: 'warn', message: 'Protected PCI-DSS compliance: Masking 16-digit credit card primary numbers (PANs)' },
        { type: 'success', message: 'Successfully validated 11,042 transactions schema. Rejecting 78 malformed entries to DLQ (Dead Letter Queue).' }
      ],
      stats: { throughput: 5620, recordsCount: 11042, activeSparkThreads: 48, dataMaskedCount: 11042 }
    },
    {
      step: 3,
      logs: [
        { type: 'info', message: 'Executing dimensional model join: transaction fact mapped to credit limits and customer segments.' },
        { type: 'info', message: 'Aggregating metric calculations: current hour high-frequency fraud velocity indicators.' },
        { type: 'success', message: 'Medallion Gold layer successfully written & compacted. Z-Order index optimized.' }
      ],
      stats: { throughput: 6150, recordsCount: 11018, activeSparkThreads: 32, dataMaskedCount: 11018 }
    },
    {
      step: 4,
      logs: [
        { type: 'success', message: 'Publishing aggregated metrics directly to BigQuery & Snowflake marts.' },
        { type: 'success', message: 'Triggered XGBoost Fraud Scoring model hook: flag raised on 3 suspicious card events.' },
        { type: 'success', message: 'Pipeline runs complete. SOC2 standards fully satisfied!' }
      ],
      stats: { throughput: 0, recordsCount: 11018, activeSparkThreads: 0, dataMaskedCount: 11018 }
    }
  ];

  const currentLogsSource = pipelineType === 'healthcare' ? runSampleLogs : financialRunLogs;

  const addLog = (type: 'info' | 'success' | 'warn', message: string) => {
    const timeStamp = new Date().toLocaleTimeString();
    setLogs(prev => [
      { id: `${Date.now()}-${Math.random()}`, time: timeStamp, type, message },
      ...prev.slice(0, 50) // keep last 50 logs
    ]);
  };

  const startSimulation = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setCurrentStep(0);
    
    addLog('info', `===== Initializing Big Data Stream Simulation [${pipelineType === 'healthcare' ? 'MetLife Healthcare Claims' : 'Capital One Transaction Log'}] =====`);
    
    // Simulate steps iteratively
    const stepsCount = 5;
    for (let index = 0; index < stepsCount; index++) {
      setCurrentStep(index);
      const stepData = currentLogsSource[index];
      
      // Update statistics
      setProcessingStats(stepData.stats);
      
      // Print logs corresponding to this step with slight delay
      for (let logIndex = 0; logIndex < stepData.logs.length; logIndex++) {
        const log = stepData.logs[logIndex];
        await new Promise(resolve => setTimeout(resolve, 600));
        addLog(log.type as any, log.message);
      }
      
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    setIsRunning(false);
  };

  useEffect(() => {
    // Soft log preview on load
    addLog('info', 'System ready. Select a pipeline and click "Run Ingestion" to simulate data engineering processing streams.');
  }, [pipelineType]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl" id="pipeline-panel">
      {/* Header Bar */}
      <div className="px-6 py-4 bg-slate-950/60 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Activity className="h-6 w-6 text-cyan-400 animate-pulse" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wide uppercase text-slate-400">Enterprise Sandbox</h4>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              Interactive Pipeline Simulator
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Selector */}
          <div className="inline-flex rounded-lg p-0.5 bg-slate-900 border border-slate-800">
            <button
              onClick={() => { if (!isRunning) setPipelineType('healthcare'); }}
              disabled={isRunning}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                pipelineType === 'healthcare'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white border border-transparent'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
              id="btn-pipeline-healthcare"
            >
              Healthcare (MetLife context)
            </button>
            <button
              onClick={() => { if (!isRunning) setPipelineType('financial'); }}
              disabled={isRunning}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                pipelineType === 'financial'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  : 'text-slate-400 hover:text-white border border-transparent'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
              id="btn-pipeline-financial"
            >
              Finance (Capital One context)
            </button>
          </div>

          <button
            onClick={startSimulation}
            disabled={isRunning}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wider text-slate-950 transition duration-300 transform active:scale-95 ${
              isRunning 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.3)]'
            }`}
             id="btn-run-simulation"
          >
            {isRunning ? (
              <>
                <RotateCw className="h-3 w-3 animate-spin text-slate-500" />
                INGESTING...
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-slate-950 text-slate-910" />
                RUN INGESTION
              </>
            )}
          </button>
        </div>
      </div>

      {/* Visual Workspace Matrix */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 relative">
          {/* Connector Line overlay */}
          <div className="hidden lg:block absolute top-[54px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-cyan-500/10 via-teal-500/20 via-emerald-500/20 to-indigo-500/10 z-0"></div>

          {/* Step 1: Raw Sources */}
          <div className={`relative flex flex-col items-center bg-slate-950/40 p-4 rounded-xl border transition duration-300 z-10 ${
            currentStep === 0 ? 'border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)] bg-cyan-950/10' : 'border-slate-800/80 hover:border-slate-700'
          }`}>
            <div className={`p-3 rounded-xl mb-3 flex items-center justify-center ${
              currentStep === 0 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}>
              {pipelineType === 'healthcare' ? <Flame className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
            </div>
            <span className="text-[10px] font-mono uppercase text-cyan-400 font-semibold mb-1">Sources</span>
            <h4 className="text-white text-xs font-bold text-center">
              {pipelineType === 'healthcare' ? 'EHR / FHIR APIs' : 'Kafka Streams'}
            </h4>
            <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
              {pipelineType === 'healthcare' ? 'Structured XML/JSON' : 'Real-time Transactions'}
            </p>
            {currentStep === 0 && (
              <motion.div layoutId="pipelineBubble" className="absolute -bottom-2 h-1.5 w-6 rounded bg-cyan-400" />
            )}
          </div>

          {/* Step 2: Bronze Layer */}
          <div className={`relative flex flex-col items-center bg-slate-950/40 p-4 rounded-xl border transition duration-300 z-10 ${
            currentStep === 1 ? 'border-amber-600 shadow-[0_0_15px_rgba(217,119,6,0.15)] bg-slate-900' : 'border-slate-800/80 hover:border-slate-700'
          }`}>
            <div className={`p-3 rounded-xl mb-3 flex items-center justify-center ${
              currentStep === 1 ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              <Database className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase text-amber-500 font-semibold mb-1">Bronze Zone</span>
            <h4 className="text-white text-xs font-bold text-center">Raw Data Lake</h4>
            <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
              Delta Lake / S3 / ADLS Gen2
            </p>
            {currentStep === 1 && (
              <motion.div layoutId="pipelineBubble" className="absolute -bottom-2 h-1.5 w-6 rounded bg-amber-500" />
            )}
          </div>

          {/* Step 3: Silver Layer */}
          <div className={`relative flex flex-col items-center bg-slate-950/40 p-4 rounded-xl border transition duration-300 z-10 ${
            currentStep === 2 ? 'border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.15)] bg-slate-900' : 'border-slate-800/80 hover:border-slate-700'
          }`}>
            <div className={`p-3 rounded-xl mb-3 flex items-center justify-center ${
              currentStep === 2 ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}>
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase text-sky-400 font-semibold mb-1">Silver Zone</span>
            <h4 className="text-white text-xs font-bold text-center">Refined & Enriched</h4>
            <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
              PII Masked / Cleansed
            </p>
            {currentStep === 2 && (
              <motion.div layoutId="pipelineBubble" className="absolute -bottom-2 h-1.5 w-6 rounded bg-sky-400" />
            )}
          </div>

          {/* Step 4: Gold Layer */}
          <div className={`relative flex flex-col items-center bg-slate-950/40 p-4 rounded-xl border transition duration-300 z-10 ${
            currentStep === 3 ? 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.15)] bg-slate-900' : 'border-slate-800/80 hover:border-slate-700'
          }`}>
            <div className={`p-3 rounded-xl mb-3 flex items-center justify-center ${
              currentStep === 3 ? 'bg-yellow-400 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}>
              <Settings className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase text-yellow-400 font-semibold mb-1">Gold Zone</span>
            <h4 className="text-white text-xs font-bold text-center">Aggregated Marts</h4>
            <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
              Dimensional Models
            </p>
            {currentStep === 3 && (
              <motion.div layoutId="pipelineBubble" className="absolute -bottom-2 h-1.5 w-6 rounded bg-yellow-400" />
            )}
          </div>

          {/* Step 5: Gold Consumers */}
          <div className={`relative flex flex-col items-center bg-slate-950/40 p-4 rounded-xl border transition duration-300 z-10 ${
            currentStep === 4 ? 'border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.15)] bg-slate-900' : 'border-slate-800/80 hover:border-slate-700'
          }`}>
            <div className={`p-3 rounded-xl mb-3 flex items-center justify-center ${
              currentStep === 4 ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}>
              <Terminal className="h-5 w-5" />
            </div>
            <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold mb-1">Reporting & AI</span>
            <h4 className="text-white text-xs font-bold text-center">Snowflake / LLMs</h4>
            <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
              Power BI & Generative Inference
            </p>
            {currentStep === 4 && (
              <motion.div layoutId="pipelineBubble" className="absolute -bottom-2 h-1.5 w-6 rounded bg-emerald-400" />
            )}
          </div>
        </div>

        {/* Dynamic Running Progress Metrics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800/60 text-center">
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Active Velocity</div>
            <div className="text-lg font-mono font-bold text-cyan-400 mt-1">
              {processingStats.throughput > 0 ? `${processingStats.throughput.toLocaleString()} rec/s` : '0 rec/s'}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Total Volume</div>
            <div className="text-lg font-mono font-bold text-white mt-1">
              {processingStats.recordsCount > 0 ? `${processingStats.recordsCount.toLocaleString()} events` : '0 events'}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">CPU Spark Execs</div>
            <div className="text-lg font-mono font-bold text-indigo-400 mt-1">
              {processingStats.activeSparkThreads > 0 ? `${processingStats.activeSparkThreads} active vCPUs` : 'IDLE'}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Compliance Masking</div>
            <div className="text-lg font-mono font-bold text-emerald-400 mt-1">
              {processingStats.dataMaskedCount > 0 ? `${processingStats.dataMaskedCount.toLocaleString()} PII logs` : 'CLEAN'}
            </div>
          </div>
        </div>

        {/* Real-time Streaming Logs CLI terminal screen */}
        <div className="mt-6 flex flex-col bg-black/80 rounded-xl border border-slate-800 font-mono text-xs overflow-hidden">
          <div className="px-4 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider ml-1">Spark Streaming Console logs</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">v3.5.1 LTS</span>
          </div>

          <div className="p-4 h-48 overflow-y-auto flex flex-col-reverse gap-2">
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2 leading-relaxed"
                >
                  <span className="text-slate-500 text-[10px]">{log.time}</span>
                  {log.type === 'success' && <span className="text-emerald-400 font-bold">[SUCCESS]</span>}
                  {log.type === 'info' && <span className="text-cyan-400 font-bold">[INFO]</span>}
                  {log.type === 'warn' && <span className="text-amber-500 font-bold">[WARN]</span>}
                  <span className={`${
                    log.type === 'success' ? 'text-slate-300' :
                    log.type === 'warn' ? 'text-amber-100' : 'text-slate-400'
                  }`}>
                    {log.message}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
            {logs.length === 0 && (
              <div className="text-slate-500 text-center py-10 italic">
                Logs is pristine. Initiate simulation to view live events diagnostics.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
